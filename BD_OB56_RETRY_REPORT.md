# BD OB56 RETRY REPORT
Scope: BD only. IND disabled/not tested. Site maintenance unchanged by this workflow.
## Static check: compile all python files
OK compile ./JXEFF_pb2.py
OK compile ./JXETeam_pb2.py
OK compile ./JXE_X.py
OK compile ./JXE_XT.py
OK compile ./StartMatch_pb2.py
OK compile ./app.py
OK compile ./br_engine.py
OK compile ./guest_generator.py
OK compile ./infoClan_pb2.py
OK compile ./message_ids.py
OK compile ./reqClan_pb2.py
OK compile ./thunderFF_pb2.py
OK compile ./zx-guest-gen__1__1_o9cb.py
## Config grep (redacted)
### app.py hits=29
135: "IND": "https://clientbp.freefireind.in",
144: return REGION_CLIENT_URLS.get(str(region or "BD").upper(), "https://clientbp.ppmainecoonghj.com")
152: return "https://clientbp.freefireind.in"
1094: def JXE_create_team(key: bytes, iv: bytes, game_version="1.135.3", region="BD") -> bytes:
1111: 8: str(game_version or "1.135.3"), 9: 6, 10: 1,
1122: def JXE_join_match(account_id: int, group_id: str, key: bytes, iv: bytes, region="BD", game_version="1.135.3") -> bytes:
1251: "ReleaseVersion": "OB56",
1354: client_version="1.135.3", access_token=""<redacted> -> Tuple[str, str]:
1524: "?version=1.135.3&lang=hi&device=android&channel=android"
1529: rel = d.get("latest_release_version") or "OB56"
1530: cv = d.get("remote_version") or "1.135.3"
1531: su = d.get("server_url") or "https://loginbp.ppmainecoonghj.com/"
1537: return ("OB56", "1.135.3", "https://loginbp.ppmainecoonghj.com/")
1586: "Host": "loginbp.ppmainecoonghj.com",
1647: _base = (server_url or "https://clientbp.ppmainecoonghj.com").rstrip("/")
1649: _host = _base.replace("https://", "").replace("http://", "").split("/")[0] or "clientbp.ppmainecoonghj.com"
1720: "server_url": acc.get("server_url") or "https://clientbp.ppmainecoonghj.com",
1744: "Host": "100067.connect.garena.com",
1759: resp = await cli.post("https://100067.connect.garena.com/oauth/guest/token/grant", headers=hdrs_grant, data=grant_data)
2122: client_version="1.135.3",
2137: client_version="1.135.3",
2307: "functional_addrs": a.get("functional_addrs") or ("" if str(region).upper() == "IND" else "202.81.106.94:39699"),
2308: "informational_addrs": a.get("informational_addrs") or ("" if str(region).upper() == "IND" else "202.81.106.13:39801"),
2313: "release_version": "OB56",
2314: "client_version": "1.135.3",
2428: return aiohttp.web.json_response({"pong": True, "app": "INFINITY BR RANK GLORY", "version": "OB56"})
3584: "ReleaseVersion": "OB56",
4189: "release_version": "OB56",
4190: "client_version": "1.135.3",
### br_engine.py hits=52
105: REGION_LANG = {'ME': 'ar', 'IND': 'hi', 'ID': 'id', 'VN': 'vi', 'TH': 'th', 'BD': 'bn', 'PK': 'ur', 'TW': 'zh', 'RU': 'ru', 'SAC': 'es', 'BR': 'pt', 'NA': 'pt', 'SG': 'pt', 'US': 'pt'}
156: PING_URL = 'https://loginbp.ppmainecoonghj.com/Ping'
203: GEN_GameVer = '1.135.3'
204: GEN_ReleaseVer = 'OB56'
209: GEN_UserAgents = ['GarenaMSDK/4.0.44(Redmi Note 12 Pro;Android 13;bn;BD;app 1.135.3 2019121229;)', 'GarenaMSDK/4.0.44(Samsung SM-M135F;Android 13;bn;BD;app 1.135.3 2019121229;)', 'GarenaMSDK/4.0.44(Realme RMX3630;Android
214: r = httpx.get('https://version.ggwhitehawk.com/live/ver.php', params={'version': '1.135.3', 'lang': 'bn', 'device': 'android', 'channel': 'android', 'appstore': 'googleplay', 'region': 'BD', 'whitelist_version': '1.3.0',
218: LoginBp = d['server_url'].replace('https://', '').replace('http://', '').rstrip('/')
219: return (Ver, Ob, LoginBp)
235: Url = 'https://100067.connect.garena.com/api/v2/oauth/guest:register'
239: Hdr = {'User-Agent': UaStr, 'Authorization': f'Signature {Sig}', 'Cookie': GEN_SharedCookie, 'Accept': 'application/json', 'Content-Type': 'application/json; charset=utf-8', 'Host': '100067.connect.garena.com', 'Connecti
248: Url = 'https://100067.connect.garena.com/api/v2/oauth/guest/token:<redacted>'
249: Hdr = {'User-Agent': UaStr, 'Accept': 'application/json', 'Content-Type': 'application/json; charset=utf-8', 'Host': '100067.connect.garena.com', 'Connection': 'Keep-Alive', 'Accept-Encoding': 'gzip'}
520: headers = {'User-Agent': 'UnityPlayer/2018.4.12f1 (UnityWebRequest/1.0, libcurl/8.5.0-DEV)', 'Accept': '*/*', 'Accept-Encoding': 'deflate, gzip', 'Content-Type': 'application/x-www-form-urlencoded', 'X-Unity-Version': '2
787: e = {'account_id': int(a.get('account_id') or uid), 'nickname': a.get('nickname') or a.get('name') or f'JXE_{str(uid)[-4:]}', 'region': a.get('region', 'BD'), 'level': int(a.get('level', 2) or 2), 'exp': int(a.get('exp',
805: e = {'account_id': int(a.get('account_id') or uid), 'nickname': a.get('nickname') or a.get('name') or f'JXE_{str(uid)[-4:]}', 'region': tdata.get('region', 'BD'), 'level': int(a.get('level', 2) or 2), 'exp': int(a.get('e
949: gop_1 = gops[0] if gops else 'https://ffmconnect.ppmainecoonghj.com'
953: res = (lr or 'OB56', rv or '1.135.3', su, gop_1, app_version)
958: fallback = ('OB56', '1.135.3', 'https://loginbp.ppmainecoonghj.com/', 'https://ffmconnect.ppmainecoonghj.com', app_version or '1.135.3')
963: url = 'https://100067.connect.garena.com/oauth/guest/token/grant'
964: hdrs = {'Host': '100067.connect.garena.com', 'User-Agent': 'Dalvik/2.1.0 (Linux; U; Android 12; SM-G998B Build/SP1A.210812.016)', 'Content-Type': 'application/x-www-form-urlencoded', 'Accept-Encoding': 'gzip, deflate, br
1220: OB56_MAP_RESOURCES = [{1: 3, 2: 394}, {1: 4, 2: 391}, {1: 5, 2: 192}, {1: 29, 2: 204}, {1: 22, 2: 120}, {1: 14, 2: 175}, {1: 21}]
1222: def create_team(key, iv, region='BD', game_version='1.135.3', mode=1, match_mode=1):
1225: fields = {1: 1, 2: {2: bytes.fromhex('01'), 3: int(mode), 4: 3, 5: 'en', 8: {1: 'IDC3', 2: 123, 3: region}, 9: 2, 10: bytes.fromhex('01090a0b1219202729'), 11: 1, 13: int(match_mode), 14: {1: '08FBA33B4BABE279020539033333
1236: def accept_team_invite(target_uid, group_id, key, iv, region='BD', game_version='1.135.3'):
1238: fields = {1: 4, 2: {1: int(target_uid), 3: int(target_uid), 4: bytes.fromhex('0107090a0b120f19202729'), 8: 1, 9: {1: '<hex-redacted>
1250: REGION_PROFILES: Dict[str, Dict[str, Any]] = {'IND': {'pkg_name': 'com.garena.game.ffi', 'apk_hash': 'dd9d4c174e0472d34b7fd34bd5924bc9', 'app_dir': '/data/app/~~OlJmIW-Yzl-44x2WnJP4Nw==/com.garena.game.ffi-_eDk_pQQMiFk1Y
1266: def jxe_br_create_team(key, iv, game_version='1.135.3', region='BD'):
1268: fields = {1: 1, 2: {2: bytes.fromhex('01'), 3: 1, 4: 3, 5: 'en', 8: [{1: 'IDC2', 3: reg}, {1: 'IDC3', 3: reg}, {1: 'IDC1', 3: reg}], 9: 2, 10: bytes.fromhex('01090a0b1219202729'), 11: 1, 13: 1, 14: {1: _BRR_14_1, 2: 181,
1285: def jxe_br_join_match(account_id, group_id, key, iv, region='BD', game_version='1.135.3'):
1362: f.update({3: str(datetime.now())[:-7], 4: 'free fire', 5: 1 if plat_str in ('1', '4') else plat_int, 7: str(client_version or '1.135.3'), 11: 'CarrierDataNetwork', 19: (dev or {}).get('unique_device_id') or f'Google|{uui
1385: req_headers = {'Host': 'loginbp.ppmainecoonghj.com', 'Accept': '*/*', 'Accept-Encoding': 'deflate, gzip', 'Authorization': 'Bearer ', 'Content-Type': 'application/x-www-form-urlencoded', 'ReleaseVersion': f'{release_vers
1443: _host = server_url.replace('https://', '').replace('http://', '').split('/')[0] or 'clientbp.ppmainecoonghj.com'
1491: hdrs['Host'] = 'loginbp.ppmainecoonghj.com'
1528: hdrs['Host'] = _urlp(base_url).hostname or 'clientbp.ppmainecoonghj.com'
1530: hdrs['Host'] = 'clientbp.ppmainecoonghj.com'
2094: async def build_match_startup_packets(token, udp_key, match_code, account_id, block_val, server_ip='', region='ID', client_version='1.135.3', client_version_code='2019121229', access_token='', mode_id=BR_MODE_ID, map_id=
2613: async def play_game(server_ip_port, thunder, sharma, udp_key, match_code, account_id, player_region, client_version, key, iv, match_index, on_match_complete=None, bot_uid=None):
2874: return 'https://clientbp.freefireind.in'
2877: return 'https://clientbp.ppmainecoonghj.com'
2884: return 'https://clientbp.freefireind.in'
2901: hdrs = {'Expect': '100-continue', 'Authorization': f'Bearer {jwt_token}', 'X-Unity-Version': '2018.4.12f1', 'X-GA': 'v1 1', 'ReleaseVersion': 'OB56', 'Content-Type': 'application/octet-stream', 'User-Agent': 'UnityPlayer
3241: _gv = str(current_account_data.get('client_version', '1.135.3')) if isinstance(current_account_data, dict) else '1.135.3'
3296: region_index = 0
3734: region_index = (region_index + 1) % len(REGION_ROTATION_LIST)
3735: current_search_region = REGION_ROTATION_LIST[region_index]
3738: current_search_region = REGION_ROTATION_LIST[region_index]
3968: new_match = asyncio.create_task(play_game(server_ip_port, thunder, sharma, udp_key, match_code, effective, current_search_region, client_version, current_key, current_iv, match_index=match_index, on_match_complete=trigge
3980: print_success(f'[MATCH FOUND] {uid_str} ({current_search_region}) -> {server_ip_port} | Match #{match_index} ({_mcap}) · Instant reconnect')
4313: url = f'https://100067.connect.garena.com/oauth/token/inspect?token=<redacted>}'
4416: _hd = {'authorization': f"Bearer {ad['token']}", 'host': ad['server_url'].replace('https://', '').split('/')[0], 'x-ga': 'v1 1', 'content-type': 'application/x-www-form-urlencoded', 'accept-encoding': 'deflate, gzip', 'r
4430: ping_task = asyncio.create_task(ping_worker(acc_id, ad['token'], ad.get('release_version', 'OB56'), region=reg, ping_url=_purl))
4450: await functional_battle_royale(ad['functional_addrs'], tcp_online, ad.get('region', 'BD'), ad.get('client_version', '1.135.3'), ad['aes_ak'], ad['iv_i'], account_id=acc_id, account_data=ad, account_level=int(ad.get('leve
### guest_generator.py hits=28
52: RELEASE_VER = "OB56"
53: GAME_VERSION = "1.135.3"
58: URL_GUEST_REGISTER = "https://100067.connect.garena.com/api/v2/oauth/guest:register"
59: URL_TOKEN_GRANT = "https://100067.connect.garena.com/api/v2/oauth/guest/token:<redacted>"
60: URL_MAJOR_LOGIN = "https://loginbp.ppmainecoonghj.com/MajorLogin"
61: URL_MAJOR_REGISTER = "https://loginbp.ppmainecoonghj.com/MajorRegister"
62: URL_NEWBIE_CHOICE = "https://loginbp.ppmainecoonghj.com/ChooseNewbieChoice"
63: URL_GETLOGIN_IND = "https://clientbp.freefireind.in/GetLoginData"
106: "GarenaMSDK/4.0.44(Redmi Note 12 Pro;Android 13;bn;BD;app 1.135.3 2019121229;)",
107: "GarenaMSDK/4.0.44(Samsung SM-M135F;Android 13;bn;BD;app 1.135.3 2019121229;)",
108: "GarenaMSDK/4.0.44(Realme RMX3630;Android 12;bn;BD;app 1.135.3 2019121229;)",
109: "GarenaMSDK/4.0.44(Vivo V2149;Android 13;en;BD;app 1.135.3 2019121229;)",
110: "GarenaMSDK/4.0.44(OnePlus CPH2411;Android 13;en;BD;app 1.135.3 2019121229;)",
283: app_version = "2.135.1" if reg == "IND" else "1.135.1"
303: res = ("OB56", "1.135.3", "https://loginbp.ppmainecoonghj.com/", "https://ffmconnect.ppmainecoonghj.com", app_version)
308: server_url = j.get("server_url") or "https://loginbp.ppmainecoonghj.com/"
309: remote_version = j.get("remote_version") or "1.135.3"
310: latest_release = j.get("latest_release_version") or "OB56"
312: gop_1 = gops[0] if gops else "https://ffmconnect.ppmainecoonghj.com"
458: "Host": "100067.connect.garena.com",
507: "Host": "100067.connect.garena.com",
535: host_hdr = base.replace("https://", "").replace("http://", "").split("/")[0] or "loginbp.ppmainecoonghj.com"
587: host_hdr = base.replace("https://", "").replace("http://", "").split("/")[0] or "loginbp.ppmainecoonghj.com"
753: Defaults to Active mode (active_mode=True) for full OB56 in-game initialization.
865: if region.upper() == "IND" and ("client.ind.freefiremobile.com" in str(server_url_raw) or "ppmainecoonghj.com" in str(server_url_raw)):
866: server_url_raw = "https://clientbp.freefireind.in"
900: func_addrs = "" if region.upper() == "IND" else "202.81.106.94:39699"
901: info_addrs = "" if region.upper() == "IND" else "202.81.106.13:39801"
### JXE_X.py hits=0
### JXE_XT.py hits=0
### railway.toml hits=0
### nixpacks.toml hits=0
### requirements.txt hits=0
## Import guest_generator
REGIONS=None
functions=AccountGenerator, Any, Config, Dict, GarenaClient, List, Optional, ThreadPoolExecutor, Tuple, as_completed, build_login_and_data_payloads, create_proto, datetime, decode_protobuf_dict, decode_varint, encode_varint, fetch_version_config, generate_password, generate_random_name, now_str, pad, quote, timezone, unpad
## Live test: zx register/token, BD only
FATAL AttributeError: module 'zxguest' has no attribute 'gen_password'
```
Traceback (most recent call last):
  File "<stdin>", line 50, in <module>
AttributeError: module 'zxguest' has no attribute 'gen_password'

```
