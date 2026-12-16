# OB56 guest report
Changed: ['br_engine.py']
GUEST_URL_HOSTS ['100067.connect.garena.com', 'clientbp.freefireind.in', 'core-bs.ggpolarbear.com', 'dl-bs.ggpolarbear.com', 'ffmconnect.ppmainecoonghj.com', 'loginbp.ppmainecoonghj.com', 'play.google.com', 'version.ggwhitehawk.com']
GUEST_VERSION_STRINGS ['1.135.1', '1.135.21', 'OB56']
app.py VERSION_STRINGS ['1.135.21', 'OB56']
br_engine.py VERSION_STRINGS ['1.135.14', '1.135.21', 'OB56']
GUEST_FUNCS ['_save_account_record', '_save_device_entry', 'build_login_and_data_payloads', 'create_proto', 'decode_protobuf_dict', 'decode_varint', 'encode_varint', 'fetch_version_config', 'generate_password', 'generate_random_name', 'now_str']
SIG _save_account_record(data: Dict[str, Any], output_filename: Optional[str] = None) -> None
SIG _save_device_entry(uid_key: str, device_id: str, client_ip: str, dev_tuple: Optional[Tuple[str, str, str, str]] = None) -> None
SIG build_login_and_data_payloads(access_token: str, open_id: str, platform: Any, game_version: str, lang_code: str = 'en', region: str = 'BD', client_ip: Optional[str] = None, device_id: Optional[str] = None, device_profile: Optional[Dict[str, Any]] = None) -> Tuple[bytes, bytes]
SIG create_proto(fields: Dict[Any, Any]) -> bytes
SIG decode_protobuf_dict(data: bytes) -> dict
SIG decode_varint(data: bytes, offset: int) -> Tuple[Optional[int], int]
SIG encode_varint(n: int) -> bytes
SIG fetch_version_config(region: str = 'BD', session: Optional[requests.sessions.Session] = None) -> Tuple[str, str, str, str, str]
SIG generate_password() -> str
SIG generate_random_name(prefix: str = 'Rifat') -> str
SIG now_str() -> str
CONST ACCOUNTS_FILE=/home/ru...len67
CONST CURRENT_DIR=/home/ru...len53
CONST DEFAULT_VERCFG_SIGN=1.ca0297f5195a4bdf
CONST DEVICES_FILE=/home/ru...len66
PROTO StartMatch_pb2 ok msgs=['StartUDPMatch']
PROTO reqClan_pb2 ok msgs=['MyMessage']
PROTO infoClan_pb2 ok msgs=['ActivityLog', 'GuildInfo', 'GuildInfoResponse', 'GuildReq', 'MemberBasicInfo', 'MemberEntry']
PROTO JXEFF_pb2 ok msgs=['GetLoginDataRes', 'MajorLoginGameSecurity', 'MajorLoginReq', 'MajorLoginRes', 'StartMatch']
PROTO JXETeam_pb2 ok msgs=['GetLoginDataRes', 'MajorLoginGameSecurity', 'MajorLoginReq', 'MajorLoginRes', 'StartMatch']
PROTO thunderFF_pb2 ok msgs=['GetLoginDataRes', 'MajorLoginGameSecurity', 'MajorLoginReq', 'MajorLoginRes', 'StartMatch']
GUEST_CANDIDATES ['generate_password', 'generate_random_name']
TRY generate_password params=[]
REGISTER generate_password type=str truthy=True
TRY generate_random_name params=['prefix']
REGISTER generate_random_name type=str truthy=True
LOGIN skipped: no uid/pw from register
