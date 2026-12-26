import sys

from gravitino import GravitinoAdminClient


if __name__ == "__main__":
    client = GravitinoAdminClient(uri=sys.argv[1])
    print([metalake.name() for metalake in client.list_metalakes()])
