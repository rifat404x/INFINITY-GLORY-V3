# BD OB56 RETRY6 REPORT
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
agent=Dalvik/2.1.0 (Linux; U; Android 13; SM-S918B Build/TP1A.220624.014)
vercfg release=OB56 game_version=1.135.3 login_url=https://loginbp.ppmainecoonghj.com/ gop_url=https://ffmconnect.ppmainecoonghj.com login_version=1.135.1
zx register uid=8578402612
zx auth type=dict keys=['access_token', 'open_id']
zx token open_id=50ef5da072bee597ae38f688e9892939 access_len=64
build payloads kw=['access_token', 'game_version', 'lang_code', 'open_id', 'platform', 'region']
payload lens login=1168 data=1168
TRY major_login before-register
HTTP POST https://loginbp.ppmainecoonghj.com/MajorLogin -> 500 len=65 body=M�,�����[j�-�P��j�~�õ�����6a�H%:a�I2�Zܨ�7�Wz�'�N�

major_login result type=NoneType None
TRY major_register base name=Rifat_FAQZA gv=1.135.3 lang=en
HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

major_register result None
TRY major_login after base
HTTP POST https://loginbp.ppmainecoonghj.com/MajorLogin -> 500 len=65 body=����[JY���{�	�@�e�����u�F؇����y�EI+ol����w�M0�JRL�

major_login result type=NoneType None
TRY major_register login_version name=Rifat_OEO7U gv=1.135.1 lang=en
HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

major_register result None
TRY major_login after login_version
HTTP POST https://loginbp.ppmainecoonghj.com/MajorLogin -> 500 len=65 body=5���	@�#|�؁�L彧����5k�[�����vv=�-��/ჹ(���l��p�Y��r�

major_login result type=NoneType None
TRY major_register bn name=Rifat_2VOV3 gv=1.135.3 lang=bn
HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

HTTP POST https://loginbp.ppmainecoonghj.com/MajorRegister -> 500 len=1 body=

major_register result None
TRY major_login after bn
HTTP POST https://loginbp.ppmainecoonghj.com/MajorLogin -> 500 len=65 body=w�LWg�x�A�h0V$lC��p�[1���*�|�x���+���\Ijδ�!hԏ�Rg��t"�CL

major_login result type=NoneType None
## RESULT pass=False uid=8578402612 jwt_len=0

## guest_generator lines 760-890
```python
760:             v = rj.get(str(k))
761:             if isinstance(v, dict) and "data" in v:
762:                 return v["data"]
763:             if k in rj and not isinstance(rj[k], dict):
764:                 return rj[k]
765:             if isinstance(v, dict):
766:                 return v.get("data")
767:             return None
768: 
769:         release_v, game_version, login_url, gop_url, app_version = fetch_version_config(region, api.session)
770:         lang = Config.REGION_LANG.get(region.upper(), "en")
771: 
772:         for _attempt in range(2):
773:             try:
774:                 password = custom_password or generate_password()
775: 
776:                 # 1. Guest Registration
777:                 uid = api.register_account(password, gop_url, app_version, status_cb=callback)
778:                 if not uid:
779:                     if callback and api.last_error:
780:                         callback(f"[WARN] {api.last_error}")
781:                     if "429" in api.last_error:
782:                         break
783:                     continue
784: 
785:                 # 2. Token Grant
786:                 tok = api.grant_token(uid, password, gop_url, app_version)
787:                 if not tok:
788:                     if callback and api.last_error:
789:                         callback(f"[WARN] {api.last_error}")
790:                     continue
791: 
792:                 open_id = tok["open_id"]
793:                 access_token = tok["access_token"]
794:                 platform = tok.get("platform", 4)
795:                 client_ip = random.choice(REGIONAL_IPS.get(region.upper(), REGIONAL_IPS["BD"]))
796:                 device_id = f"Google|{uuid.uuid4()}"
797:                 dev_tuple = random.choice(DEVICES)
798:                 dev_prof = {
799:                     "model": dev_tuple[0],
800:                     "system_software": dev_tuple[1],
801:                     "gpu_renderer": dev_tuple[2],
802:                     "gpu_version": dev_tuple[3],
803:                 }
804:                 _save_device_entry(uid, device_id, client_ip, dev_tuple=dev_tuple)
805:                 _save_device_entry(open_id, device_id, client_ip, dev_tuple=dev_tuple)
806: 
807:                 # 3. Payloads & MajorRegister
808:                 major_payload, login_payload = build_login_and_data_payloads(
809:                     access_token, open_id, platform, game_version, lang, region, client_ip, device_id=device_id, device_profile=dev_prof
810:                 )
811: 
812:                 nick = generate_random_name(prefix)
813:                 mreg_nick = api.major_register(release_v, access_token, open_id, nick, game_version, login_url, lang, prefix=prefix)
814:                 if not mreg_nick:
815:                     if callback and api.last_error:
816:                         callback(f"[WARN] {api.last_error}")
817:                     continue
818:                 nick = mreg_nick
819: 
820:                 # 4. MajorLogin
821:                 res_json = None
822:                 for _login_att in range(3):
823:                     mp, lp = build_login_and_data_payloads(
824:                         access_token, open_id, platform, game_version, lang, region, client_ip, device_id=device_id, device_profile=dev_prof
825:                     )
826:                     res_json = api.major_login(mp, login_url, release_v)
827:                     if res_json and (("8" in res_json) or (8 in res_json)):
828:                         major_payload = mp
829:                         login_payload = lp
830:                         break
831:                     time.sleep(0.01)
832: 
833:                 if not res_json:
834:                     if callback and api.last_error:
835:                         callback(f"[WARN] {api.last_error}")
836:                     continue
837: 
838:                 jwt_token = _gd(res_json, 8)
839:                 server_url_raw = _gd(res_json, 10)
840:                 account_id = _gd(res_json, 1)
841: 
842:                 if not jwt_token:
843:                     continue
844: 
845:                 # Region selection if server_url not yet returned
846:                 if not server_url_raw:
847:                     api.choose_region(region, jwt_token, login_url, release_v)
848:                     for _login_att2 in range(3):
849:                         mp2, lp2 = build_login_and_data_payloads(
850:                             access_token, open_id, platform, game_version, lang, region, client_ip, device_id=device_id, device_profile=dev_prof
851:                         )
852:                         res_json2 = api.major_login(mp2, login_url, release_v)
853:                         if res_json2 and (("10" in res_json2) or (10 in res_json2)):
854:                             res_json = res_json2
855:                             login_payload = lp2
856:                             break
857:                         time.sleep(0.01)
858: 
859:                     jwt_token = _gd(res_json, 8) or jwt_token
860:                     server_url_raw = _gd(res_json, 10)
861:                     account_id = _gd(res_json, 1) or account_id
862: 
863:                 if not server_url_raw:
864:                     continue
865:                 if region.upper() == "IND" and ("client.ind.freefiremobile.com" in str(server_url_raw) or "ppmainecoonghj.com" in str(server_url_raw)):
866:                     server_url_raw = "https://clientbp.freefireind.in"
867: 
868:                 server_time = _gd(res_json, 21)
869:                 aes_ak = _gd(res_json, 22)
870:                 iv_i = _gd(res_json, 23)
871:                 if "__RAW_HEX__" in res_json and "__OFFSET__" in res_json:
872:                     try:
873:                         _raw = bytes.fromhex(res_json["__RAW_HEX__"])[int(res_json["__OFFSET__"]):]
874:                         _off = 0
875:                         _rf = {}
876:                         while _off < len(_raw):
877:                             _tag, _off = decode_varint(_raw, _off)
878:                             if _tag is None: break
879:                             _fn, _wt = _tag >> 3, _tag & 7
880:                             if _wt == 0: _, _off = decode_varint(_raw, _off)
881:                             elif _wt == 2:
882:                                 _ln, _off = decode_varint(_raw, _off)
883:                                 if _ln is None or _off + _ln > len(_raw): break
884:                                 _rf[_fn] = _raw[_off:_off + _ln]; _off += _ln
885:                             elif _wt == 1: _off += 8
886:                             elif _wt == 5: _off += 4
887:                             else: break
888:                         if isinstance(_rf.get(22), (bytes, bytearray)) and len(_rf[22]) == 16:
889:                             aes_ak = _rf[22]
890:                         if isinstance(_rf.get(23), (bytes, bytearray)) and len(_rf[23]) == 16:
```
