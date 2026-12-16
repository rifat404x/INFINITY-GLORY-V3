"""BD-only OB56 guest login, new orchestration.

Why this is not the old failing logic:
- Old test unpacked the token dict as a tuple, then reused one incomplete
  payload (no client_ip/device_id/device_profile) for every retry.
- This module validates the token dict, builds a complete payload, tries
  MajorLogin first, calls MajorRegister at most once, and rebuilds a fresh
  device identity for each login attempt (the server rejects some combos
  with HTTP 500). IND is rejected. Passwords/tokens are never logged.
"""
import argparse, importlib.util, inspect, json, random, re, sys, time, traceback, uuid
import requests
import guest_generator as gg

REGION = 'BD'
SECRETS = []
LOG = []

def redact(s):
    s = str(s)
    for x in SECRETS:
        if x and len(str(x)) > 6:
            s = s.replace(str(x), '<redacted>')
    s = re.sub(r'eyJ[A-Za-z0-9_\-\.]{20,}', '<jwt-redacted>', s)
    return s[:4000]

def log(x=''):
    s = redact(x); print(s, flush=True); LOG.append(s)

def load_zx():
    spec = importlib.util.spec_from_file_location('zxguest', 'zx-guest-gen__1__1_o9cb.py')
    zx = importlib.util.module_from_spec(spec); spec.loader.exec_module(zx)
    return zx

def pick_ua(zx):
    for n in sorted(dir(zx)):
        if ('ua' in n.lower() or 'agent' in n.lower()) and callable(getattr(zx, n)):
            try:
                v = getattr(zx, n)()
                if isinstance(v, str) and len(v) > 10:
                    return v
            except Exception:
                pass
    return 'Dalvik/2.1.0 (Linux; U; Android 13; SM-S918B Build/TP1A.220624.014)'

def parse_auth(auth):
    if isinstance(auth, dict):
        open_id = str(auth.get('open_id') or auth.get('openid') or '')
        access = auth.get('access_token') or auth.get('token') or ''
        platform = auth.get('platform', 4)
    elif isinstance(auth, (list, tuple)) and len(auth) >= 2:
        open_id, access, platform = str(auth[0]), auth[1], 4
    else:
        raise RuntimeError('unexpected auth type ' + type(auth).__name__)
    if not open_id or open_id == 'open_id' or len(access or '') <= 20:
        raise RuntimeError(f'bad token parse open_id={open_id!r} access_len={len(access or "")}')
    return open_id, access, platform

def fresh_identity(region):
    ips = getattr(gg, 'REGIONAL_IPS', {}).get(region) or ['103.120.170.25']
    client_ip = random.choice(ips)
    devices = getattr(gg, 'DEVICES', None) or [('SM-S918B', 'Android 13', 'Adreno (TM) 740', 'OpenGL ES 3.2')]
    model, system_software, gpu_renderer, gpu_version = random.choice(devices)
    device_id = 'Google|' + str(uuid.uuid4())
    dev_prof = {'model': model, 'system_software': system_software,
                'gpu_renderer': gpu_renderer, 'gpu_version': gpu_version}
    return client_ip, device_id, dev_prof

def field(res, num, *names):
    if not isinstance(res, dict):
        return None
    for k in (str(num), num) + names:
        if res.get(k):
            return res[k]
    return None

def run(region='BD', login_attempts=8):
    if region != 'BD':
        raise ValueError('BD only: IND and other regions are disabled')
    zx = load_zx()
    reg_cfg = gg.REGIONS.get('BD', {}) if isinstance(getattr(gg, 'REGIONS', None), dict) else {}
    release, game_version, login_url, gop_url, login_version = gg.fetch_version_config('BD')
    lang = 'bn'; prefix = reg_cfg.get('prefix', 'Rifat')
    log(f'vercfg release={release} game={game_version} login_ver={login_version} login_url={login_url} gop={gop_url} lang={lang} prefix={prefix}')
    game_version = getattr(gg, 'GAME_VERSION', game_version)  # GAME_VERSION override: payload fields must match OB56 client 1.135.21, not vercfg 1.135.3
    log(f'game_version override -> {game_version} lang={lang}')
    sess = requests.Session(); agent = pick_ua(zx)
    password = zx.build_password('BD'); SECRETS.append(password)
    uid = zx.request_guest_uid(sess, password, agent)
    log(f'guest register uid={uid}')
    auth = zx.request_guest_auth(sess, uid, password, agent)
    log(f'auth type={type(auth).__name__} keys={sorted(auth.keys()) if isinstance(auth, dict) else ""}')
    open_id, access, platform = parse_auth(auth); SECRETS.append(access)
    log(f'token open_id={open_id} access_len={len(access)} platform={platform}')
    client = gg.GarenaClient()
    orig_post = client.session.post
    def logged_post(url, *a, **kw):
        r = orig_post(url, *a, **kw)
        log(f'HTTP {url} -> {r.status_code} len={len(r.content)} body_hex={r.content[:96].hex()}')
        return r
    client.session.post = logged_post
    def try_login(label, attempts):
        for i in range(1, attempts + 1):
            client_ip, device_id, dev_prof = fresh_identity('BD')
            major_payload, login_payload = gg.build_login_and_data_payloads(
                access, open_id, platform, game_version, lang, 'BD', client_ip,
                device_id=device_id, device_profile=dev_prof)
            log(f'{label} attempt {i}/{attempts} ip={client_ip} model={dev_prof["model"]} payload_len={len(major_payload)}')
            try:
                res = client.major_login(major_payload, login_url, release, retries=1)
            except Exception as e:
                log(f'major_login error {type(e).__name__}: {e}'); res = None
            log('major_login result ' + redact(res))
            jwt = field(res, 8, 'jwt', 'token', 'access_token')
            server = field(res, 10, 'server_url', 'server')
            account = field(res, 1, 'account_id', 'uid')
            if jwt and len(str(jwt)) > 20:
                SECRETS.append(jwt)
                return {'jwt': jwt, 'server_url': server, 'account_id': account,
                        'login_payload': login_payload, 'attempt': i}
            time.sleep(0.2)
        return None
    result = try_login('login-first', 3)
    registered = False
    if not result:
        nick = gg.generate_random_name(prefix)
        log(f'MajorRegister once nick={nick}')
        try:
            mreg = client.major_register(release, access, open_id, nick, game_version,
                                         login_url, lang=lang, prefix=prefix)
            log('major_register result ' + redact(mreg))
            registered = bool(mreg)
        except Exception as e:
            log(f'major_register error {type(e).__name__}: {e}')
        result = try_login('after-register', login_attempts)
    if not result:
        return {'pass': False, 'uid': str(uid), 'open_id': open_id, 'registered': registered}
    jwt = result['jwt']
    log(f"PASS major_login account={result['account_id']} server={result['server_url']} jwt_len={len(jwt)} attempt={result['attempt']}")
    for label, fn, args in [('choose_region BD', client.choose_region, ('BD', jwt, login_url, release)),
                            ('choose_newbie', client.choose_newbie_choice, (access, jwt, login_url, release))]:
        try:
            log(label + ' ' + redact(fn(*args)))
        except Exception as e:
            log(f'{label} error {type(e).__name__}: {e}')
    try:
        data = client.get_login_data(result['login_payload'], jwt, result['server_url'] or login_url, release)
        log('get_login_data ' + redact(data))
    except Exception as e:
        log(f'get_login_data error {type(e).__name__}: {e}')
    return {'pass': True, 'uid': str(uid), 'open_id': open_id,
            'account_id': result['account_id'], 'server_url': result['server_url'],
            'jwt_len': len(jwt), 'registered': registered}

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--region', default='BD')
    ap.add_argument('--test', action='store_true'); a = ap.parse_args()
    out = {'pass': False}
    try:
        log('# BD OB56 NEW WAY REPORT')
        log('BD only, IND disabled, site maintenance unchanged by this test.')
        out = run(a.region)
    except Exception as e:
        log('FATAL ' + type(e).__name__ + ': ' + redact(e))
        log(traceback.format_exc())
    log('RESULT ' + json.dumps(out, default=str))
    if a.test:
        open('BD_NEW_WAY_REPORT.md', 'w', encoding='utf-8').write('\n'.join(LOG) + '\n')
    return 0 if out.get('pass') else 2

if __name__ == '__main__':
    sys.exit(main())
