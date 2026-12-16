# OB56 deep research
== guest_generator.py lines=1050
HOSTS ['100067.connect.garena.com', 'clientbp.freefireind.in', 'core-bs.ggpolarbear.com', 'dl-bs.ggpolarbear.com', 'ffmconnect.ppmainecoonghj.com', 'loginbp.ppmainecoonghj.com', 'play.google.com', 'version.ggwhitehawk.com']
FUNC generate_random_name(['prefix']) line=267
FUNC generate_password([]) line=274
FUNC fetch_version_config(['region', 'session']) line=278
FUNC build_login_and_data_payloads(['access_token', 'open_id', 'platform', 'game_version', 'lang_code', 'region', 'client_ip', 'device_id', 'device_profile']) line=356
FUNC register_account(['self', 'password', 'gop_url', 'app_version', 'retries', 'status_cb']) line=434
FUNC grant_token(['self', 'uid', 'password', 'gop_url', 'app_version', 'retries']) line=495
FUNC major_register(['self', 'release_v', 'access_token', 'open_id', 'name', 'game_version', 'login_url', 'lang', 'prefix']) line=532
FUNC major_login(['self', 'payload', 'login_url', 'release_version', 'retries']) line=584
FUNC get_login_data(['self', 'payload', 'jwt_token', 'server_url', 'release_version']) line=682
FUNC generate_batch(['cls', 'count', 'region', 'prefix', 'active_mode', 'callback']) line=991
CTX guest_generator.py:9 import hashlib
CTX guest_generator.py:52 RELEASE_VER = "OB56"
CTX guest_generator.py:53 GAME_VERSION = "1.135.21"
CTX guest_generator.py:54 GAME_VERSION_CODE = "2019121229"
CTX guest_generator.py:106 "GarenaMSDK/4.0.44(Redmi Note 12 Pro;Android 13;bn;BD;app 1.135.21 2019121229;)",
CTX guest_generator.py:107 "GarenaMSDK/4.0.44(Samsung SM-M135F;Android 13;bn;BD;app 1.135.21 2019121229;)",
CTX guest_generator.py:108 "GarenaMSDK/4.0.44(Realme RMX3630;Android 12;bn;BD;app 1.135.21 2019121229;)",
CTX guest_generator.py:109 "GarenaMSDK/4.0.44(Vivo V2149;Android 13;en;BD;app 1.135.21 2019121229;)",
CTX guest_generator.py:110 "GarenaMSDK/4.0.44(OnePlus CPH2411;Android 13;en;BD;app 1.135.21 2019121229;)",
CTX guest_generator.py:130 _VERCFG_SIGN_CACHE: Dict[str, str] = {"IND": "1.763c4ba554933976", "BD": "1.ca0297f5195a4bdf"}
CTX guest_generator.py:131 DEFAULT_VERCFG_SIGN = "1.ca0297f5195a4bdf"
CTX guest_generator.py:275 return hashlib.sha256((str(uuid.uuid4()) + str(time.time())).encode()).hexdigest().upper()
CTX guest_generator.py:283 app_version = "2.134.1" if reg == "IND" else "1.135.1"
CTX guest_generator.py:294 app_version = best
CTX guest_generator.py:299 f"https://version.ggwhitehawk.com/live/ver.php?version={app_version}"
CTX guest_generator.py:303 res = ("OB56", "1.135.21", "https://loginbp.ppmainecoonghj.com/", "https://ffmconnect.ppmainecoonghj.com", app_version)
CTX guest_generator.py:309 remote_version = j.get("remote_version") or "1.135.21"
CTX guest_generator.py:310 latest_release = j.get("latest_release_version") or "OB56"
CTX guest_generator.py:313 if j.get("vercfg_sign"):
CTX guest_generator.py:314 _VERCFG_SIGN_CACHE[reg] = str(j["vercfg_sign"])
CTX guest_generator.py:315 res = (latest_release, remote_version, server_url, gop_1, app_version)
CTX guest_generator.py:353 107: DEFAULT_VERCFG_SIGN,
CTX guest_generator.py:375 major_login[107] = _VERCFG_SIGN_CACHE.get(reg_upper, DEFAULT_VERCFG_SIGN)
CTX guest_generator.py:444 sig = hmac.new(Config.API_SECRET_KEY.encode(), data_str.encode(), hashlib.sha256).hexdigest()
CTX guest_generator.py:753 Defaults to Active mode (active_mode=True) for full OB56 in-game initialization.
CTX guest_generator.py:769 release_v, game_version, login_url, gop_url, app_version = fetch_version_config(region, api.session)
CTX guest_generator.py:777 uid = api.register_account(password, gop_url, app_version, status_cb=callback)
CTX guest_generator.py:786 tok = api.grant_token(uid, password, gop_url, app_version)
== br_engine.py lines=4626
HOSTS ['1.1.1.1', '100067.connect.garena.com', '148.113.25.200', '8.8.8.8', 'client.us.freefiremobile.com', 'clientbp.freefireind.in', 'clientbp.ppmainecoonghj.com', 'core-bs.ggpolarbear.com', 'core-tata.freefireind.in', 'dl-bs.ggpolarbear.com', 'dl-sg-production.freefiremobile.com', 'dl-tata.freefireind.in', 'ffmconnect.ppmainecoonghj.com', 'loginbp.ppmainecoonghj.com', 'version.ggwhitehawk.com']
FUNC _gen_veraddr([]) line=213
FUNC _gen_name([]) line=222
FUNC _gen_pwd([]) line=226
FUNC _gen_sig(['payload']) line=229
FUNC _gen_reg(['app_ver']) line=232
FUNC _gen_accs(['uid', 'pwd', 'app_ver']) line=246
FUNC _gen_crvr(['n']) line=258
FUNC _gen_f_vint(['f', 'v']) line=272
FUNC _gen_f_str(['f', 's']) line=275
FUNC _gen_f_bytes(['f', 'b']) line=279
FUNC _gen_enaes(['hex_data']) line=282
FUNC _gen_encode_open_id(['open_id']) line=288
FUNC _gen_majreg(['nick', 'access_tok', 'open_id', 'pwd', 'host', 'ob']) line=292
FUNC _gen_check_active(['uid', 'pwd']) line=307
FUNC _gen_save_account(['uid', 'pwd']) line=314
FUNC _gen_one_account(['ver', 'ob', 'host']) line=335
FUNC auto_generate_accounts(['count']) line=358
FUNC _load_glory([]) line=407
FUNC _save_glory(['n']) line=414
FUNC add_glory(['n']) line=419
FUNC register_match_task(['uid', 'task']) line=599
FUNC cancel_matches_for_uid(['uid']) line=611
FUNC _inc_match(['uid']) line=621
FUNC _dec_match(['uid']) line=626
FUNC _get_match_count(['uid']) line=632
FUNC _get_total_match_count([]) line=636
FUNC _team_member_join(['uid', 'ts', 'confirmed']) line=667
FUNC _load_token_cache([]) line=732
FUNC _save_token_cache(['cache']) line=759
FUNC get_playstore_version([]) line=902
FUNC version_config_invalidate([]) line=912
FUNC _get_app_version_async(['reg']) line=916
FUNC version_config(['region']) line=930
FUNC get_access_token(['uid', 'password']) line=962
FUNC start_match_team(['account_id', 'key', 'iv', 'region', 'mode', 'match_mode']) line=1241
FUNC get_app_version(['region']) line=1255
FUNC jxe_br_join_match(['account_id', 'group_id', 'key', 'iv', 'region', 'game_version']) line=1285
FUNC jxe_br_start_match(['account_id', 'key', 'iv', 'region']) line=1290
FUNC _build_real_login_fields(['access_token', 'open_id', 'platform', 'client_version', 'dev', 'lang_code', 'region']) line=1323
FUNC build_majorlogin_payload(['open_id', 'access_token', 'platform', 'client_version', 'dev', 'region']) line=1375
FUNC gl_major_login(['payload', 'login_url', 'release_version']) line=1383
FUNC gl_get_login_data(['payload', 'jwt_token', 'server_url', 'release_version']) line=1441
FUNC _check_majorlogin_ban(['proto', 'raw_bytes']) line=1470
FUNC send_majorlogin(['data', 'release_version', 'server_url']) line=1485
FUNC send_getlogin(['data', 'base_url', 'token', 'release_version']) line=1519
FUNC build_match_startup_packets(['token', 'udp_key', 'match_code', 'account_id', 'block_val', 'server_ip', 'region', 'client_version', 'client_version_code', 'access_token', 'mode_id', 'map_id', 'client_launch_ticks']) line=2094
FUNC _create_clan_payload(['clan_id']) line=2887
FUNC join_clan(['jwt_token', 'clan_id', 'region_hint', 'server_url']) line=2894
FUNC _register_credentials(['ad']) line=4157
FUNC process_account_token(['access_token']) line=4298
FUNC account_loop_guest(['uid', 'password', 'region_override', 'clan_override', 'group_id']) line=4466
FUNC account_loop_token(['token']) line=4509
FUNC register_account(['self']) line=66
FUNC increment_match(['self']) line=75
FUNC increment_match_started(['self']) line=78
FUNC register_writer(['self']) line=87
FUNC unregister_writer(['self']) line=90
FUNC _generate_movement(['self']) line=2203
FUNC trigger_post_match_refresh([]) line=3309
FUNC _member_match_trigger(['my_epoch']) line=3569
CTX br_engine.py:3 import requests, hmac, string, hashlib
CTX br_engine.py:203 GEN_GameVer = '1.135.21'
CTX br_engine.py:204 GEN_ReleaseVer = 'OB56'
CTX br_engine.py:209 GEN_UserAgents = ['GarenaMSDK/4.0.44(Redmi Note 12 Pro;Android 13;bn;BD;app 1.135.21 2019121229;)', 'GarenaMSDK/4.0.44(Samsung SM-M135F;Android 13;bn;BD;app 1.135.21 2019121229;)', 'GarenaMSDK/4.0.44(Realme RMX3630;Andro
CTX br_engine.py:214 r = httpx.get('https://version.ggwhitehawk.com/live/ver.php', params={'version': '1.135.21', 'lang': 'bn', 'device': 'android', 'channel': 'android', 'appstore': 'googleplay', 'region': 'BD', 'whitelist_version': '1.3.0'
CTX br_engine.py:230 return hmac.new(GEN_Akey, payload.encode(), hashlib.sha256).hexdigest()
CTX br_engine.py:520 headers = {'User-Agent': 'UnityPlayer/2018.4.12f1 (UnityWebRequest/1.0, libcurl/8.5.0-DEV)', 'Accept': '*/*', 'Accept-Encoding': 'deflate, gzip', 'Content-Type': 'application/x-www-form-urlencoded', 'X-Unity-Version': '2
CTX br_engine.py:787 e = {'account_id': int(a.get('account_id') or uid), 'nickname': a.get('nickname') or a.get('name') or f'JXE_{str(uid)[-4:]}', 'region': a.get('region', 'BD'), 'level': int(a.get('level', 2) or 2), 'exp': int(a.get('exp',
CTX br_engine.py:805 e = {'account_id': int(a.get('account_id') or uid), 'nickname': a.get('nickname') or a.get('name') or f'JXE_{str(uid)[-4:]}', 'region': tdata.get('region', 'BD'), 'level': int(a.get('level', 2) or 2), 'exp': int(a.get('e
CTX br_engine.py:908 _VERCFG_SIGN_CACHE: Dict[str, str] = {}
CTX br_engine.py:910 DEFAULT_VERCFG_SIGN = 'c8e41b7a...len32'
CTX br_engine.py:923 ver = await asyncio.wait_for(asyncio.to_thread(get_app_version, reg), timeout=2.5)
CTX br_engine.py:924 ver = ver or prof['default_client_version']
CTX br_engine.py:926 ver = prof['default_client_version']
CTX br_engine.py:938 app_version = await _get_app_version_async(reg)
CTX br_engine.py:940 url = f'https://version.ggwhitehawk.com/live/ver.php?version={app_version}&lang={lang}&device=android&channel=android&appstore=googleplay&region={reg}&whitelist_version=1.3.0&whitelist_sp_version=1.0.0'
CTX br_engine.py:950 if d.get('vercfg_sign'):
CTX br_engine.py:951 _VERCFG_SIGN_CACHE[reg] = str(d['vercfg_sign'])
CTX br_engine.py:953 res = (lr or 'OB56', rv or '1.135.21', su, gop_1, app_version)
CTX br_engine.py:958 fallback = ('OB56', '1.135.21', 'https://loginbp.ppmainecoonghj.com/', 'https://ffmconnect.ppmainecoonghj.com', app_version or '1.135.21')
CTX br_engine.py:1220 OB56_MAP_RESOURCES = [{1: 3, 2: 394}, {1: 4, 2: 391}, {1: 5, 2: 192}, {1: 29, 2: 204}, {1: 22, 2: 120}, {1: 14, 2: 175}, {1: 21}]
CTX br_engine.py:1225 fields = {1: 1, 2: {2: bytes.fromhex('01'), 3: int(mode), 4: 3, 5: 'en', 8: {1: 'IDC3', 2: 123, 3: region}, 9: 2, 10: bytes.fromhex('01090a0b1219202729'), 11: 1, 13: int(match_mode), 14: {1: '08FBA33B...len128', 2: 478, 
CTX br_engine.py:1238 fields = {1: 4, 2: {1: int(target_uid), 3: int(target_uid), 4: bytes.fromhex('0107090a0b120f19202729'), 8: 1, 9: {1: '08FBA33B...len128', 2: 235, 3: {14: 80, 11: 86}, 4: '{Y\\R', 6: 13, 7: {2: 4}, 8: str(game_version or 
CTX br_engine.py:1250 REGION_PROFILES: Dict[str, Dict[str, Any]] = {'IND': {'pkg_name': 'com.garena.game.ffi', 'apk_hash': 'dd9d4c17...len32', 'app_dir': '/data/app/~~OlJmIW-Yzl-44x2WnJP4Nw==/com.garena.game.ffi-_eDk_pQQMiFk1YUeqwJBvQ==', 'li
CTX br_engine.py:1258 return play_scraper(prof['play_pkg']).get('version') or prof['default_client_version']
CTX br_engine.py:1260 return prof['default_client_version']
CTX br_engine.py:1268 fields = {1: 1, 2: {2: bytes.fromhex('01'), 3: 1, 4: 3, 5: 'en', 8: [{1: 'IDC2', 3: reg}, {1: 'IDC3', 3: reg}, {1: 'IDC1', 3: reg}], 9: 2, 10: bytes.fromhex('01090a0b1219202729'), 11: 1, 13: 1, 14: {1: _BRR_14_1, 2: 181,
CTX br_engine.py:1304 _REAL_CLIENT_PROFILE = {8: 'Android OS 14 / API-34 (UP1A.231005.007/E135FXXSEEZE2)', 9: 'Handheld', 12: 1672, 13: 750, 14: '338', 15: 'ARMv7 VFPv3 NEON | 2002 | 8', 16: 3702, 17: 'Mali-G52', 18: 'OpenGL ES 3.2 v1.r38p1-0
CTX br_engine.py:1328 f[107] = _VERCFG_SIGN_CACHE.get(reg, DEFAULT_VERCFG_SIGN)
CTX br_engine.py:1362 f.update({3: str(datetime.now())[:-7], 4: 'free fire', 5: 1 if plat_str in ('1', '4') else plat_int, 7: str(client_version or '1.135.21'), 11: 'CarrierDataNetwork', 19: (dev or {}).get('unique_device_id') or f'Google|{uu
CTX br_engine.py:1377 f = _build_real_login_fields(access_token, open_id, platform, client_version, dev=dev, region=region)
CTX br_engine.py:1662 if hasattr(proto.main, 'client_version'):
CTX br_engine.py:1663 proto.main.client_version.remote_version = client_version
CTX br_engine.py:1738 return _sync_zigzag_encode_signed(n)
CTX br_engine.py:2109 mid += _sync_has_ssan_zig(len(client_version)) + client_version.encode()
CTX br_engine.py:2110 mid += _sync_has_ssan_zig(len(client_version_code)) + client_version_code.encode()
CTX br_engine.py:2131 body += await zigzag_encode_signed(int(x))
CTX br_engine.py:2132 body += await zigzag_encode_signed(int(y))
CTX br_engine.py:2133 body += await zigzag_encode_signed(int(z))
CTX br_engine.py:2901 hdrs = {'Expect': '100-continue', 'Authorization': f'Bearer {jwt_token}', 'X-Unity-Version': '2018.4.12f1', 'X-GA': 'v1 1', 'ReleaseVersion': 'OB56', 'Content-Type': 'application/octet-stream', 'User-Agent': 'UnityPlayer
CTX br_engine.py:3241 _gv = str(current_account_data.get('client_version', '1.135.21')) if isinstance(current_account_data, dict) else '1.135.21'
CTX br_engine.py:3403 pkt = create_team(current_key, current_iv, region=account_region, game_version=client_version)
CTX br_engine.py:3755 await start_game_battle_royale(current_search_region, client_version, writer, current_key, current_iv)
CTX br_engine.py:3962 thunder, sharma = await build_match_startup_packets(token, udp_key, match_code, effective, block_val or 0, server_ip=server_ip_port, region=account_region, client_version=client_version, access_token=acc_tok, mode_id=mid
CTX br_engine.py:3968 new_match = asyncio.create_task(play_game(server_ip_port, thunder, sharma, udp_key, match_code, effective, current_search_region, client_version, current_key, current_iv, match_index=match_index, on_match_complete=trigge
CTX br_engine.py:4289 ad = {'account_id': mresp.account_id, 'nickname': nick, 'region': region, 'level': level, 'exp': exp, 'likes': likes, 'open_id': oid, 'access_token': at, 'platform': str(pf), 'token': mresp.token, 'server_time': mresp.se
CTX br_engine.py:4343 ad = {'account_id': mresp.account_id, 'nickname': nick, 'region': region, 'level': level, 'exp': exp, 'likes': likes, 'open_id': oid, 'access_token': access_token, 'platform': str(pf), 'token': mresp.token, 'server_time'
CTX br_engine.py:4416 _hd = {'authorization': f"Bearer {ad['token']}", 'host': ad['server_url'].replace('https://', '').split('/')[0], 'x-ga': 'v1 1', 'content-type': 'application/x-www-form-urlencoded', 'accept-encoding': 'deflate, gzip', 'r
CTX br_engine.py:4430 ping_task = asyncio.create_task(ping_worker(acc_id, ad['token'], ad.get('release_version', 'OB56'), region=reg, ping_url=_purl))
CTX br_engine.py:4450 await functional_battle_royale(ad['functional_addrs'], tcp_online, ad.get('region', 'BD'), ad.get('client_version', '1.135.21'), ad['aes_ak'], ad['iv_i'], account_id=acc_id, account_data=ad, account_level=int(ad.get('lev
== app.py lines=4228
HOSTS ['1.1.1.1', '100067.connect.garena.com', '8.8.8.8', 'client.us.freefiremobile.com', 'clientbp.freefireind.in', 'clientbp.ppmainecoonghj.com', 'dl-sg-production.freefiremobile.com', 'localhost', 'loginbp.ppmainecoonghj.com', 'version.ggwhitehawk.com']
FUNC _load_glory([]) line=378
FUNC _save_glory(['n']) line=393
FUNC add_glory(['n']) line=403
FUNC _inc_match(['uid']) line=412
FUNC _dec_match(['uid']) line=419
FUNC _get_match_count(['uid']) line=426
FUNC _get_total_match_count([]) line=431
FUNC _make_session_token([]) line=513
FUNC _load_token_cache([]) line=626
FUNC _save_token_cache(['cache']) line=646
FUNC _extract_member_glory(['raw_bytes']) line=940
FUNC JXE_join_match(['account_id', 'group_id', 'key', 'iv', 'region', 'game_version']) line=1122
FUNC JXE_start_match(['account_id', 'key', 'iv', 'region']) line=1143
FUNC start_match_team(['account_id', 'key', 'iv', 'region']) line=1178
FUNC _create_clan_payload(['clan_id']) line=1231
FUNC join_clan(['jwt_token', 'clan_id', 'region', 'server_url']) line=1239
FUNC build_match_startup_packets(['token', 'udp_key', 'match_code', 'account_id', 'block_val', 'server_ip', 'region', 'client_version', 'access_token']) line=1352
FUNC _get_version_config_cached([]) line=1516
FUNC gl_major_login(['payload', 'login_url', 'release_version']) line=1583
FUNC gl_get_login_data(['payload', 'jwt_token', 'server_url', 'release_version']) line=1646
FUNC account_loop_guest(['uid', 'password', 'region_override', 'clan_override', 'group_id']) line=2166
FUNC _safe_join(['base']) line=2368
FUNC serve_login(['request']) line=2393
FUNC api_register(['request']) line=2728
FUNC api_login(['request']) line=2748
FUNC _fast_refresh_clan_for_uid(['uid']) line=3367
FUNC _load_clan_history([]) line=3385
FUNC _save_clan_history(['data']) line=3403
FUNC _pick_clan_auth_candidates(['region']) line=3441
FUNC _pick_clan_auth(['region']) line=3500
FUNC fetch_clan_info_live(['clan_id', 'region', 'force']) line=3544
FUNC api_clan_info(['request']) line=3704
FUNC api_clan_reset_baseline(['request']) line=3712
FUNC api_admin_login(['request']) line=3764
FUNC register_account(['self', 'uid', 'nickname', 'region', 'level', 'exp', 'likes', 'token', 'auth_uid', 'group_id', 'clan_id']) line=252
FUNC increment_match(['self', 'uid']) line=316
FUNC increment_match_started(['self']) line=326
FUNC register_writer(['self', 'uid', 'w']) line=350
FUNC unregister_writer(['self', 'uid', 'w']) line=353
CTX app.py:9 import hashlib
CTX app.py:441 "password": hashlib.sha256(ADMIN_PASSWORD.encode()).hexdigest(),
CTX app.py:454 admin_pwd_hash = hashlib.sha256(ADMIN_PASSWORD.encode()).hexdigest()
CTX app.py:455 if "admin" not in data or data.get("admin", {}).get("password") != admin_pwd_hash:
CTX app.py:457 "password": admin_pwd_hash,
CTX app.py:510 return hashlib.sha256(pw.encode()).hexdigest()
CTX app.py:1111 8: str(game_version or "1.135.21"), 9: 6, 10: 1,
CTX app.py:1212 if hasattr(proto, "main") and hasattr(proto.main, "client_version"):
CTX app.py:1213 proto.main.client_version.remote_version = client_version
CTX app.py:1251 "ReleaseVersion": "OB56",
CTX app.py:1354 client_version="1.135.21", access_token="") -> Tuple[str, str]:
CTX app.py:1373 mid += await has_ssan_zig(len(client_version)) + client_version.encode()
CTX app.py:1397 account_id: Any, player_region: str, client_version: str,
CTX app.py:1524 "?version=1.135.21&lang=hi&device=android&channel=android"
CTX app.py:1529 rel = d.get("latest_release_version") or "OB56"
CTX app.py:1530 cv = d.get("remote_version") or "1.135.21"
CTX app.py:1537 return ("OB56", "1.135.21", "https://loginbp.ppmainecoonghj.com/")
CTX app.py:1733 release_v, app_version, login_url = await _get_version_config_cached()
CTX app.py:1784 access_token, open_id, platform, app_version, region=region,
CTX app.py:2122 client_version="1.135.21",
CTX app.py:2137 client_version="1.135.21",
CTX app.py:2313 "release_version": "OB56",
CTX app.py:2314 "client_version": "1.135.21",
CTX app.py:2428 return aiohttp.web.json_response({"pong": True, "app": "INFINITY BR RANK GLORY", "version": "OB56"})
CTX app.py:2738 "password": _hash_password(p),
CTX app.py:2754 if not user_rec or user_rec.get("password") != _hash_password(p):
CTX app.py:3124 if not u or u.get("password") != _hash_password(old_pw):
CTX app.py:3126 u["password"] = _hash_password(new_pw)
CTX app.py:3584 "ReleaseVersion": "OB56",
CTX app.py:3934 users[username] = {"password": _hash_password(pw), "credits": cr, "created": time.time(), "guilds": [], "is_admin": False}
CTX app.py:3948 users[username]["password"] = _hash_password(pw)
CTX app.py:4189 "release_version": "OB56",
CTX app.py:4190 "client_version": "1.135.21",
VER 1.135.21 keys=['abhotupdate_cdn_url', 'abhotupdate_check', 'appstore_url', 'backup_appstore_url', 'backup_cdn_url', 'billboard_bg_url', 'billboard_cdn_url', 'billboard_msg', 'cdn_url', 'client_ip', 'code', 'core_ip_list', 'core_url', 'country_code', 'device_whitelist_sp_version', 'device_whitelist_version', 'force_refresh_restype', 'gamevar', 'garena_hint', 'garena_login', 'gdpr_version', 'ggp_url', 'gop_url', 'img_cdn_url', 'is_firewall_open', 'is_server_open', 'latest_release_version', 'login_download_optionalpack', 'login_failed_count', 'max_store', 'max_video', 'max_web', 'min_hint_size', 'multi_region', 'need_check_ip_list', 'need_track_hotupdate', 'network_log_server', 'patchnote_url', 'remote_option_version', 'remote_option_version_astc', 'server_time', 'should_check_ab_load', 'space_required_in_GB', 'test_url', 'use_background_download', 'use_background_download_lobby', 'use_login_optional_download', 'vercfg_sign', 'web_log_server', 'web_url', 'whitelist_mask', 'whitelist_sp_mask']
VER 1.135.21 is_server_open=True
VER 1.135.21 is_firewall_open=False
VER 1.135.21 cdn_url=https://dl.cdn.freefiremobile.com/live/ABHotUpdates/
VER 1.135.21 backup_cdn_url=https://dl.cdn.freefiremobile.com/live/ABHotUpdates/
VER 1.135.21 abhotupdate_cdn_url=https://dl-core.cdn.freefiremobile.com/live/ABHotUpdates/
VER 1.135.21 img_cdn_url=https://dl.cdn.freefiremobile.com/common/
VER 1.135.21 latest_release_version=OB56
VER 1.135.21 gdpr_version=0
VER 1.135.21 billboard_cdn_url=https://cdn.wildflamestudio.com/common/OB56/CSH/patchupdate/sghBvjioz101.ff_extend;https://cdn.wildflamestudio.com/common/OB56/CSH/patchupdate/sghfuHFHf102.ff_extend;https://cdn.wildflamestudio.com/common/OB56/CSH/patchu
VER 1.135.21 web_url=
VER 1.135.21 billboard_bg_url=https://dl.cdn.freefiremobile.com/common/OB23/version/Patch_Bg.png
VER 1.135.21 patchnote_url=https://cdn.wildflamestudio.com/common/web_event/aswqooiwd/fCl3KPbP.html?lang=en
VER 1.135.21 server_time=1797405741
VER 1.135.21 network_log_server=https://sgnetwork.ggblueshark.com/
VER 1.135.21 web_log_server=https://networkselftest.ff.garena.com/api/
VER 1.135.21 test_url=
VER 1.135.21 core_url=csoversea.castle.freefiremobile.com
VER 1.135.21 appstore_url=http://play.google.com/store/apps/details?id=com.dts.freefireth
VER 1.135.21 backup_appstore_url=
VER 1.135.21 gop_url=
VER 1.135.21 remote_option_version=optionallocres:52|optionalavatarres:873|optionalclothres:1313|optionalfootballres:27|optionalfullscreencgres:319|optionalhuntinggroundres:246|optionalinfection:125|optionalingameres:521|optionallobbyres:705|optionallonew
VER 1.135.21 remote_option_version_astc=optionallocres:52|optionalavatarres:835|optionalclothres:1313|optionalfootballres:29|optionalfullscreencgres:306|optionalhuntinggroundres:216|optionalinfection:124|optionalingameres:481|optionallobbyres:708|optionallonew
VER 1.135.21 device_whitelist_version=1.8.1
VER 1.135.21 device_whitelist_sp_version=1.0.0
VER 1.135.21 ggp_url=na-gin.freefiremobile.com
VER 1.135.21 vercfg_sign=1.0fa24c98c01c340c
VER 1.134.21 keys=['abhotupdate_cdn_url', 'abhotupdate_check', 'appstore_url', 'backup_appstore_url', 'backup_cdn_url', 'billboard_bg_url', 'billboard_cdn_url', 'billboard_msg', 'cdn_url', 'client_ip', 'code', 'core_ip_list', 'core_url', 'country_code', 'device_whitelist_sp_version', 'device_whitelist_version', 'force_refresh_restype', 'gamevar', 'garena_hint', 'garena_login', 'gdpr_version', 'ggp_url', 'gop_url', 'img_cdn_url', 'is_firewall_open', 'is_review_server', 'is_server_open', 'latest_release_version', 'login_download_optionalpack', 'login_failed_count', 'max_store', 'max_video', 'max_web', 'min_hint_size', 'multi_region', 'need_check_ip_list', 'need_track_hotupdate', 'network_log_server', 'patchnote_url', 'remote_option_version', 'remote_option_version_astc', 'remote_version', 'server_time', 'server_url', 'should_check_ab_load', 'space_required_in_GB', 'test_url', 'use_background_download', 'use_background_download_lobby', 'use_login_optional_download', 'vercfg_sign', 'web_log_server', 'web_url', 'whitelist_mask', 'whitelist_sp_mask']
VER 1.134.21 is_server_open=True
VER 1.134.21 is_firewall_open=False
VER 1.134.21 cdn_url=https://dl.cdn.freefiremobile.com/live/ABHotUpdates/
VER 1.134.21 backup_cdn_url=https://dl.cdn.freefiremobile.com/live/ABHotUpdates/
VER 1.134.21 abhotupdate_cdn_url=https://dl-core.cdn.freefiremobile.com/live/ABHotUpdates/
VER 1.134.21 img_cdn_url=https://dl.cdn.freefiremobile.com/common/
VER 1.134.21 latest_release_version=OB56
VER 1.134.21 remote_version=1.134.21
VER 1.134.21 server_url=https://loginbp.ppmainecoonghj.com/
VER 1.134.21 is_review_server=False
VER 1.134.21 gdpr_version=0
VER 1.134.21 billboard_cdn_url=https://cdn.wildflamestudio.com/common/OB56/CSH/patchupdate/sghBvjioz101.ff_extend;https://cdn.wildflamestudio.com/common/OB56/CSH/patchupdate/sghfuHFHf102.ff_extend;https://cdn.wildflamestudio.com/common/OB56/CSH/patchu
VER 1.134.21 web_url=
VER 1.134.21 billboard_bg_url=https://dl.cdn.freefiremobile.com/common/OB23/version/Patch_Bg.png
VER 1.134.21 patchnote_url=https://cdn.wildflamestudio.com/common/web_event/aswqooiwd/fCl3KPbP.html?lang=en
VER 1.134.21 server_time=1797405743
VER 1.134.21 network_log_server=https://sgnetwork.ggblueshark.com/
VER 1.134.21 web_log_server=https://networkselftest.ff.garena.com/api/
VER 1.134.21 test_url=
VER 1.134.21 core_url=csoversea.castle.freefiremobile.com
VER 1.134.21 appstore_url=http://play.google.com/store/apps/details?id=com.dts.freefireth
VER 1.134.21 backup_appstore_url=
VER 1.134.21 gop_url=
VER 1.134.21 remote_option_version=optionallocres:51|optionalavatarres:832|optionalclothres:1270|optionalfootballres:27|optionalfullscreencgres:319|optionalhuntinggroundres:246|optionalinfection:125|optionalingameres:516|optionallobbyres:667|optionallonew
VER 1.134.21 remote_option_version_astc=optionallocres:51|optionalavatarres:794|optionalclothres:1270|optionalfootballres:29|optionalfullscreencgres:306|optionalhuntinggroundres:216|optionalinfection:124|optionalingameres:476|optionallobbyres:668|optionallonew
VER 1.134.21 device_whitelist_version=1.8.1
VER 1.134.21 device_whitelist_sp_version=1.0.0
VER 1.134.21 ggp_url=na-gin.freefiremobile.com
VER 1.134.21 vercfg_sign=1.0fa24c98c01c340c
fetch_version_config sig (region: str = 'BD', session: Optional[requests.sessions.Session] = None) -> Tuple[str, str, str, str, str]
VERCFG args=() type=tuple
VERCFG ('OB56', '1.135.3', 'https://loginbp.ppmainecoonghj.com/', 'https://ffmconnect.ppmainecoonghj.com', '1.135.1')
PROTO StartMatch_pb2 msgs=['DESCRIPTOR', 'StartUDPMatch']
PROTO JXEFF_pb2.StartMatch fields=[(2, 'main')]
PROTO thunderFF_pb2.MajorLoginReq fields=[(3, 'event_time'), (4, 'game_name'), (5, 'platform_id'), (7, 'client_version'), (8, 'system_software'), (9, 'system_hardware'), (10, 'telecom_operator'), (11, 'network_type'), (12, 'screen_width'), (13, 'screen_height'), (14, 'screen_dpi'), (15, 'processor_details'), (16, 'memory'), (17, 'gpu_renderer'), (18, 'gpu_version'), (19, 'unique_device_id'), (20, 'client_ip'), (21, 'language'), (22, 'open_id'), (23, 'open_id_type'), (24, 'device_type'), (25, 'memory_available'), (29, 'access_token'), (30, 'platform_sdk_id'), (41, 'network_operator_a'), (42, 'network_type_a'), (57, 'client_using_version'), (60, 'external_storage_total'), (61, 'external_storage_available'), (62, 'internal_storage_total'), (63, 'internal_storage_available'), (64, 'game_disk_storage_available'), (65, 'game_disk_storage_total'), (66, 'external_sdcard_avail_storage'), (67, 'external_sdcard_total_storage'), (73, 'login_by'), (74, 'library_path'), (76, 'reg_avatar'), (77, 'library_token'), (78, 'channel_type'), (79, 'cpu_type'), (81, 'cpu_architecture'), (83, 'client_version_code'), (86, 'graphics_api'), (87, 'supported_astc_bitset'), (88, 'login_open_id_type'), (89, 'analytics_detail'), (92, 'loading_time'), (93, 'release_channel'), (94, 'extra_info'), (95, 'android_engine_init_flag'), (97, 'if_push'), (98, 'is_vpn'), (99, 'origin_platform_type'), (100, 'primary_platform_type')]
PROTO reqClan_pb2 msgs=['DESCRIPTOR', 'MyMessage']
PROTO infoClan_pb2 msgs=['ActivityLog', 'DESCRIPTOR', 'GuildInfo', 'GuildInfoResponse', 'GuildReq', 'MemberBasicInfo', 'MemberEntry']
