import pgserver, time, sys
db = pgserver.get_server("/tmp/pgdata")
print(db.get_uri(), flush=True)
while True:
    time.sleep(60)
