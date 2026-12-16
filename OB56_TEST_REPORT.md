# OB56 test report

Changed files: ['br_engine.py', 'app.py', 'guest_generator.py']
Client: OB56 / 1.135.21 (app 1.135.1, IND 2.134.1)
Site: NOT turned on; commit uses [skip ci].

VER latest=OB56 server_open=True server_url=None remote_echo=None
COMPILEALL root_py=True
SYSTEM guest backend_hits=82 frontend_hits=0
SYSTEM login backend_hits=200 frontend_hits=3
SYSTEM clan_join backend_hits=415 frontend_hits=65
SYSTEM active backend_hits=116 frontend_hits=58
SYSTEM match backend_hits=6 frontend_hits=0
SYSTEM glory backend_hits=183 frontend_hits=28
SYSTEM panel backend_hits=5 frontend_hits=12
SYSTEM referral backend_hits=8 frontend_hits=0
SYSTEM dashboard backend_hits=10 frontend_hits=0
SYSTEM admin backend_hits=115 frontend_hits=0
FUNCS app.py total=172 relevant=['_load_glory', '_save_glory', 'add_glory', '_inc_match', '_dec_match', '_get_match_count', '_get_total_match_count', '_make_session_token', '_load_token_cache', '_save_token_cache', '_extract_member_glory', 'JXE_join_match', 'JXE_start_match', 'start_match_team', '_create_clan_payload', 'join_clan', 'build_match_startup_packets', 'gl_major_login', 'gl_get_login_data', 'account_loop_guest', '_safe_join', 'serve_login', 'serve_admin', 'serve_dashboard', 'api_login', '_fast_refresh_clan_for_uid', '_load_clan_history', '_save_clan_history', '_pick_clan_auth_candidates', '_pick_clan_auth', 'fetch_clan_info_live', 'api_clan_info', 'api_clan_reset_baseline', 'api_referral_coupon', 'api_admin_login', 'api_admin_create_coupon', 'api_admin_coupons', 'api_admin_users', 'api_admin_add_credits', 'api_admin_notices', 'api_admin_notice_create', 'api_admin_notice_dismiss', 'api_admin_stats', 'api_admin_coupon_delete', 'api_admin_user_action', 'api_admin_squads', 'api_admin_settings', 'api_admin_bulk_action', 'api_admin_logs', 'api_admin_history', 'increment_match', 'increment_match_started']
FUNCS br_engine.py total=242 relevant=['start_web_dashboard', '_gen_check_active', '_load_glory', '_save_glory', 'add_glory', 'register_match_task', 'cancel_matches_for_uid', '_inc_match', '_dec_match', '_get_match_count', '_get_total_match_count', '_team_member_join', '_load_token_cache', '_save_token_cache', 'get_access_token', 'start_match_team', 'jxe_br_join_match', 'jxe_br_start_match', '_build_real_login_fields', 'build_majorlogin_payload', 'gl_major_login', 'gl_get_login_data', '_check_majorlogin_ban', 'send_majorlogin', 'send_getlogin', 'build_match_startup_packets', '_create_clan_payload', 'join_clan', 'process_account_token', 'account_loop_guest', 'account_loop_token', 'increment_match', 'increment_match_started', 'trigger_post_match_refresh', '_member_match_trigger']
FUNCS guest_generator.py total=26 relevant=['build_login_and_data_payloads', 'grant_token', 'major_login', 'get_login_data']
OLD_VERSION_REMAINS [('br_engine.py', '1.134.1')]
PROTO FAIL ModuleNotFoundError No module named 'StartMatch_pb2'
GUEST FAIL ModuleNotFoundError No module named 'guest_generator'
NOTE clan-join/active/StartMatch/glory live send NOT executed: no target clan/account supplied in workflow; protobuf construction + code audit only.
