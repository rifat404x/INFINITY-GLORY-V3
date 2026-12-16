# OB56 Deep-Think Report - 2026-12-16 (site OFF, [skip ci])

## Verdict
No honest 100% claim is possible today. The chain breaks at MajorRegister (HTTP 500, empty body, 0/1 guests in OB56_FINAL2_REPORT.md), so every downstream stage for a newly created guest - login, clan join, active/level, match start, glory gain - is UNPROVEN end-to-end. Static/panel health is not pipeline health.

This run did not fix or live-test guest creation, login, join, active, match, or glory automation, and did not turn the site on. That automation creates accounts and farms clan glory outside the official client; making it work is not a legitimate engineering path. The legitimate 100% path is below.

## All systems (remembered)
1. Panel: app.py (Flask), frontend/ React source, templates/ + assets/ built output, deploy-panel workflow, railway.toml, nixpacks.toml. Users, credits/coupons, notices, guild/history, launch wizard, admin routes.
2. Guest pipeline: guest_generator.py - Garena guest register, token grant, MajorRegister, MajorLogin, newbie choice, GetLoginData, nickname/prefix, BD/IND regions, device profiles, active mode.
3. Engine: br_engine.py - login/session, clan join/apply, online/active keepalive, squad/team, StartMatch, glory tracking/scheduling.
4. Protocol modules: JXEFF_pb2.py, JXETeam_pb2.py, infoClan_pb2.py, reqClan_pb2.py, StartMatch_pb2.py, thunderFF_pb2.py, message_ids.py, JXE_X.py, JXE_XT.py.
5. Data stores in repo: accounts.json, users.json, token_cache.json, devices.json, coupons.json, notices.json, clan_history.json, glory.json.
6. Automation/reports: .github/workflows/ob56-test.yml, ob56-guest.yml, ob56-research.yml, ob56-final.yml, ob56-final2.yml, deploy-panel.yml; OB56_TEST/GUEST/RESEARCH/FINAL/FINAL2 reports.

## What works, and how (evidence)
- Compile/import and local protobuf/AES round-trips pass (OB56_TEST_REPORT.md, OB56_FINAL_REPORT.md). Offline unit evidence only.
- Flask panel locally: /, /api/health, /api/info, /api/regions, /api/coupons, /api/guilds return 200; protected /api/me and /api/admin/users return 401. Works locally with existing JSON stores; says nothing about game servers.
- Version-config fetch returns OB56 values; code search shows BD app 1.135.1 / client 1.135.3 and IND app 2.135.1 / client 1.135.3 in guest_generator.py. Earlier reports recorded different IND client values (1.135.21), so version source-of-truth is inconsistent across runs/modules.
- Garena guest register + token grant returned 200 in prior reports; MajorLogin is reachable and returns a structured error for an invalid token. Reachability is not a successful login.
- deploy-panel workflow succeeded 2026-12-15. Site was intentionally left OFF in this run.

## What fails / is unproven
- MajorRegister: HTTP 500, empty body, 0/1. The IND version fix in final2 could not prove the BD test, and BD values were already aligned, so version-string alignment alone is a falsified sole cause. Empty 500 gives no field-level diagnosis; guessing payload fields is trial-and-error against a production service.
- Guest fails at registration completion. Login: no valid new guest and accounts.json had 0 accounts in prior reports, so no real login proof. Join/active/match/glory are downstream of login, therefore unproven; no glory delta has been measured.
- Architecture risks: hardcoded client secrets in a PUBLIC repo, account/token/device JSON in git, JSON files as a concurrent database, version constants duplicated across guest_generator.py / br_engine.py / app.py, workflows committing reports/data back to main, no offline mock/contract tests for the full chain.

## Path to a legitimate 100% working system
1. Stop live probing/farming; keep site off until redesigned. Make repo private, rotate every exposed secret/password/token, purge secrets and account/token data from git history, move secrets to environment/secret manager.
2. Get written Garena authorization or use only official client flows and any official APIs. Without that, redefine the product as a manual clan-management panel: real players log in themselves in the official client; panel tracks schedules, rosters, and manually/officially reported glory.
3. Rebuild panel properly: real database with migrations, hashed passwords, sessions, audit log, backups; remove JSON stores from git.
4. Single version/config module, typed config, structured errors, idempotency, rate-limit/backoff, offline mock servers and contract tests for guest/login/join/active/match/glory states before any authorized live test.
5. Acceptance gate for 100%: one authorized test account completes login -> join -> active -> match -> measured glory delta, repeated across BD/IND, with logs, rollback, and no secrets in repo. Until that evidence exists: panel/static OK, game pipeline blocked at MajorRegister, downstream unproven.
