from sqlalchemy import select
from sqlalchemy.orm import Session
from app.core.security import hash_password
from app.models.finance import PlatformSetting
from app.models.service import Service, ServiceCategory, WorkerServiceArea, WorkerSkill
from app.models.user import Address, AdminUser, CustomerProfile, User, WorkerProfile


def seed_initial_data(db: Session) -> None:
    if db.scalar(select(ServiceCategory.id).limit(1)):
        return

    categories = [
        ServiceCategory(id="cat-01", name="Electrician", slug="electrician", description="Wiring, switches, fans & lights", icon="Zap"),
        ServiceCategory(id="cat-02", name="Plumber", slug="plumber", description="Pipe repairs, taps & drainage", icon="Droplets"),
        ServiceCategory(id="cat-03", name="AC Technician", slug="ac-technician", description="AC service, gas refill & installation", icon="Wind"),
        ServiceCategory(id="cat-04", name="Carpenter", slug="carpenter", description="Furniture repair & door fitting", icon="Hammer"),
        ServiceCategory(id="cat-05", name="Painter", slug="painter", description="Interior & exterior painting", icon="PaintBucket"),
        ServiceCategory(id="cat-06", name="Appliance Repair", slug="appliance-repair", description="Washing machine, fridge & TV repair", icon="Tv"),
        ServiceCategory(id="cat-07", name="Cleaning", slug="cleaning", description="Home deep cleaning & sofa cleaning", icon="Sparkles"),
        ServiceCategory(id="cat-08", name="RO Technician", slug="ro-technician", description="RO installation & filter replacement", icon="Gauge"),
    ]
    db.add_all(categories)

    services = [
        Service(id="svc-01", category_id="cat-01", name="Fan Installation", base_price=299.0, price_unit="fixed", estimated_duration=30),
        Service(id="svc-02", category_id="cat-01", name="Switch Board Repair", base_price=199.0, price_unit="fixed", estimated_duration=45),
        Service(id="svc-05", category_id="cat-02", name="Tap Repair / Replacement", base_price=249.0, price_unit="fixed", estimated_duration=30),
        Service(id="svc-08", category_id="cat-03", name="AC Service (1 Ton)", base_price=599.0, price_unit="fixed", estimated_duration=60),
        Service(id="svc-11", category_id="cat-06", name="Washing Machine Repair", base_price=499.0, price_unit="fixed", estimated_duration=60),
        Service(id="svc-13", category_id="cat-07", name="Full Home Cleaning (2BHK)", base_price=1299.0, price_unit="fixed", estimated_duration=180),
        Service(id="svc-20", category_id="cat-08", name="RO Filter Replacement", base_price=499.0, price_unit="fixed", estimated_duration=45),
    ]
    db.add_all(services)

    admin_user = User(id="usr-admin", phone="9000000000", email="admin@kaivora.in", name="KAIVORA Admin", role="admin")
    db.add(admin_user)
    db.flush()
    db.add(AdminUser(user_id=admin_user.id, password_hash=hash_password("Admin@Kaivora2026"), is_superadmin=True))

    cust_user = User(id="usr-demo", phone="9842156789", email="arun.prakash@gmail.com", name="Arun Prakash", role="customer")
    db.add(cust_user)
    db.flush()
    db.add(CustomerProfile(user_id=cust_user.id, default_city="Coimbatore"))
    db.add(Address(id="addr-01", user_id=cust_user.id, label="Home", line1="42, Nehru Street", area="RS Puram", pincode="641002", latitude=11.0086, longitude=76.9498, is_default=True))

    wkr_user = User(id="usr-wkr-01", phone="9876543210", name="Rajan Kumar", role="worker")
    db.add(wkr_user)
    db.flush()
    wkr = WorkerProfile(
        id="wkr-01",
        user_id=wkr_user.id,
        bio="8 years experience in electrical work across Coimbatore.",
        experience_years=8,
        verification_status="approved",
        is_online=True,
        rating=4.8,
        total_reviews=142,
        total_completed_jobs=318,
        current_lat=11.0168,
        current_lng=76.9558,
    )
    db.add(wkr)
    db.flush()
    db.add_all([
        WorkerSkill(worker_id=wkr.id, service_id="svc-01", is_verified=True),
        WorkerSkill(worker_id=wkr.id, service_id="svc-02", is_verified=True),
        WorkerServiceArea(worker_id=wkr.id, area_name="RS Puram", center_lat=11.0086, center_lng=76.9498),
        WorkerServiceArea(worker_id=wkr.id, area_name="Saibaba Colony", center_lat=11.0283, center_lng=76.9482),
    ])

    db.add(PlatformSetting(key="commission_percent", value="10.0"))
    db.commit()
