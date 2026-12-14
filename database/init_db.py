
from database.postgres import engine, Base
from database import models


def initialize_database():
    print("[DATABASE] Creating tables...")

    Base.metadata.create_all(bind=engine)

    print("[DATABASE] Tables created successfully!")


if __name__ == "__main__":
    initialize_database()
