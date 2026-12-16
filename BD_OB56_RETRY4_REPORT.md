# BD OB56 RETRY4 REPORT
Fix tested: zx.request_guest_auth returns a dict; retry3 unpacked dict keys as values (open_id=open_id, access_len=12), causing MajorLogin/MajorRegister HTTP 500. BD only, IND not tested, site maintenance unchanged.
## Repo grep for same unpack pattern
guest_generator.py:495: def grant_token(self, uid: int, password: str, gop_url: str, app_version: str, retries: int = 3) -> Optional[Dict[str, Any]]:
guest_generator.py:543: 3: open_id,
guest_generator.py:786: tok = api.grant_token(uid, password, gop_url, app_version)
guest_generator.py:793: access_token = tok["access_token"]
guest_generator.py:805: _save_device_entry(open_id, device_id, client_ip, dev_tuple=dev_tuple)
guest_generator.py:809: access_token, open_id, platform, game_version, lang, region, client_ip, device_id=device_id, device_profile=dev_prof
guest_generator.py:813: mreg_nick = api.major_register(release_v, access_token, open_id, nick, game_version, login_url, lang, prefix=prefix)
guest_generator.py:824: access_token, open_id, platform, game_version, lang, region, client_ip, device_id=device_id, device_profile=dev_prof
guest_generator.py:850: access_token, open_id, platform, game_version, lang, region, client_ip, device_id=device_id, device_profile=dev_prof
app.py:1354: client_version="1.135.3", access_token="") -> Tuple[str, str]:
app.py:1578: access_token, open_id, platform, version, lang_code=lang_code, region=region,
app.py:1739: access_token = open_id = None
app.py:1765: access_token = rj.get("access_token")
app.py:1784: access_token, open_id, platform, app_version, region=region,
br_engine.py:292: def _gen_majreg(nick, access_tok, open_id, pwd, host, ob):
br_engine.py:294: fields = {1: nick, 2: access_tok, 3: open_id, 5: 102000007, 6: 4, 7: 1, 13: 1, 14: _gen_encode_open_id(open_id), 15: 'hi', 16: 2, 20: GEN_GameVer, 21: 1, 22: GEN_GgreBlob}
br_engine.py:1323: def _build_real_login_fields(access_token, open_id, platform, client_version, dev=None, lang_code='en', region='BD') -> Dict[int, Any]:
br_engine.py:1365: async def get_payload(access_token, open_id, platform, version, lang_code='en', region='ID', uid_hint=None):
br_engine.py:1367: major_login = _build_real_login_fields(access_token, open_id, platform, version, dev=dev, lang_code=lang_code, region=region)
br_engine.py:1375: async def build_majorlogin_payload(open_id, access_token, platform, client_version, dev, region='BD'):
br_engine.py:1377: f = _build_real_login_fields(access_token, open_id, platform, client_version, dev=dev, region=region)
br_engine.py:2094: async def build_match_startup_packets(token, udp_key, match_code, account_id, block_val, server_ip='', region='ID', client_version='1.135.3', client_version_code='2019121229', access_token='', mode_id=BR_MODE_ID, map_id=BR_MAP_ID, client_la
br_engine.py:3962: thunder, sharma = await build_match_startup_packets(token, udp_key, match_code, effective, block_val or 0, server_ip=server_ip_port, region=account_region, client_version=client_version, access_token=acc_tok, mode_id=mid, map_id=mp)
FATAL AttributeError: module 'zxguest' has no attribute 'random_ua'
```
Traceback (most recent call last):
  File "<stdin>", line 26, in <module>
AttributeError: module 'zxguest' has no attribute 'random_ua'

```
