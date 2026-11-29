import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.database import Base, get_db
from app.core.security import hash_password
from app.main import app
from app.models.service import Service, ServiceCategory
from app.models.user import AdminUser, User


@pytest.fixture()
def db_session():
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(bind=engine)
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    session = TestingSessionLocal()
    try:
        # Seed default category, service, and admin user
        cat = ServiceCategory(id="cat-01", name="Electrician", slug="electrician")
        svc = Service(
            id="svc-01",
            category_id="cat-01",
            name="Fan Installation",
            base_price=500.0,
            price_unit="fixed",
            estimated_duration=45,
        )
        admin_user = User(
            id="usr-admin",
            phone="9000000000",
            email="admin@kaivora.in",
            name="KAIVORA Admin",
            role="admin",
        )
        admin_cred = AdminUser(
            user_id="usr-admin",
            password_hash=hash_password("Admin@1234"),
            is_superadmin=True,
        )
        session.add_all([cat, svc, admin_user, admin_cred])
        session.commit()
        yield session
    finally:
        session.close()


@pytest.fixture()
def client(db_session):
    def _override_get_db():
        try:
            yield db_session
        finally:
            pass

    app.dependency_overrides[get_db] = _override_get_db
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()
