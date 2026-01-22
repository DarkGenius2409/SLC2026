import random
from datetime import datetime, timedelta, timezone
import firebase_admin
from firebase_admin import credentials, firestore
from faker import Faker

# ---------------- Firebase Init ----------------
cred = credentials.Certificate("serviceAccountKey.json")
firebase_admin.initialize_app(cred)
db = firestore.client()

faker = Faker()

# ---------------- Config ----------------
NUM_SCHOOLS = 2
STUDENTS_PER_SCHOOL = 5
POSTS_PER_AUTHOR = 3
COMMENTS_PER_POST = 2
CHATS = 3
MESSAGES_PER_CHAT = 5

EVENT_CATEGORIES = ["National", "State", "Regional", "School"]
EVENT_COLORS = ["red", "blue", "green", "orange"]

# ---------------- Helpers ----------------
def ts():
    return firestore.SERVER_TIMESTAMP

# ---------------- Seed ----------------
def seed_firestore():
    schools = []
    students = []
    posts = []
    comments = []
    chats = []

    # ---------- Schools ----------
    for _ in range(NUM_SCHOOLS):
        ref = db.collection("schools").document()
        ref.set({
            "name": faker.company(),
            "address": faker.street_address(),
            "city": faker.city(),
            "state": faker.state_abbr(),
            "zip": faker.zipcode(),
            "email": faker.company_email(),
            "image": faker.image_url(),
            "banner": faker.image_url(),
            "awards": [],
            "posts": [],
            "events": [],
            "students": [],
        })
        schools.append(ref)

    # ---------- Students ----------
    for school_ref in schools:
        for _ in range(STUDENTS_PER_SCHOOL):
            ref = db.collection("students").document()
            ref.set({
                "name": faker.name(),
                "email": faker.email(),
                "school": school_ref,
                "bio": faker.sentence(),
                "image": faker.image_url(),
                "banner": faker.image_url(),
                "awards": [],
                "followers": [],
                "following": [],
                "followerCount": 0,
                "followingCount": 0,
                "posts": [],
                "comments": [],
                "likes": [],
                "notifications": [],
                "notificationCount": 0,
                "chats": [],
            })
            students.append(ref)

            school_ref.update({
                "students": firestore.ArrayUnion([ref])
            })

    # ---------- Events ----------
    for school_ref in schools:
        ref = db.collection("events").document()
        start = datetime.now(timezone.utc) + timedelta(days=random.randint(1, 20))
        end = start + timedelta(hours=3)

        ref.set({
            "name": faker.catch_phrase(),
            "description": faker.paragraph(),
            "image": faker.image_url(),
            "organizer": school_ref,
            "startDate": start,
            "endDate": end,
            "location": faker.city(),
            "category": random.choice(EVENT_CATEGORIES),
            "color": random.choice(EVENT_COLORS),
            "attendees": random.sample(students, k=3),
        })

        school_ref.update({
            "events": firestore.ArrayUnion([ref])
        })

    # ---------- Posts ----------
    authors = students + schools
    for author_ref in authors:
        for _ in range(POSTS_PER_AUTHOR):
            ref = db.collection("posts").document()
            ref.set({
                "content": faker.paragraph(),
                "image": faker.image_url(),
                "author": author_ref,
                "likes": [],
                "likeCount": 0,
                "comments": [],
                "commentCount": 0,
                "createdAt": ts(),
            })
            posts.append(ref)

            author_ref.update({
                "posts": firestore.ArrayUnion([ref])
            })

    # ---------- Comments ----------
    for post_ref in posts:
        for _ in range(COMMENTS_PER_POST):
            author_ref = random.choice(students)
            ref = db.collection("comments").document()
            ref.set({
                "content": faker.sentence(),
                "author": author_ref,
                "post": post_ref,
                "likes": [],
                "createdAt": ts(),
            })
            comments.append(ref)

            # update comment arrays
            post_ref.update({
                "comments": firestore.ArrayUnion([ref]),
                "commentCount": firestore.Increment(1)
            })
            author_ref.update({
                "comments": firestore.ArrayUnion([ref])
            })

    # ---------- Likes ----------
    for target_ref in posts + comments:
        liker = random.choice(students)
        ref = db.collection("likes").document()
        ref.set({
            "user": liker,
            "target": target_ref,
            "createdAt": ts(),
        })

        liker.update({
            "likes": firestore.ArrayUnion([ref])
        })

        target_ref.update({
            "likes": firestore.ArrayUnion([ref])
        })
        # increment like count if Post
        try:
            target_ref.update({"likeCount": firestore.Increment(1)})
        except Exception:
            pass

    # ---------- Chats ----------
    for _ in range(CHATS):
        participants = random.sample(students, k=2)
        ref = db.collection("chats").document()
        ref.set({
            "participants": participants,
            "messages": [],
        })
        chats.append(ref)

        for p in participants:
            p.update({
                "chats": firestore.ArrayUnion([ref])
            })

    # ---------- Messages ----------
    for chat_ref in chats:
        participants = chat_ref.get().to_dict()["participants"]
        for _ in range(MESSAGES_PER_CHAT):
            author = random.choice(participants)
            ref = db.collection("messages").document()
            ref.set({
                "content": faker.sentence(),
                "author": author,
                "chat": chat_ref,
                "createdAt": ts(),
            })
            chat_ref.update({
                "messages": firestore.ArrayUnion([ref])
            })

    # ---------- Notifications ----------
    for student_ref in students:
        ref = db.collection("notifications").document()
        ref.set({
            "title": "New Activity",
            "message": faker.sentence(),
            "recipient": student_ref,
            "createdAt": ts(),
        })

        student_ref.update({
            "notifications": firestore.ArrayUnion([ref]),
            "notificationCount": firestore.Increment(1)
        })

    print("✅ Firestore seeded successfully")


if __name__ == "__main__":
    seed_firestore()
