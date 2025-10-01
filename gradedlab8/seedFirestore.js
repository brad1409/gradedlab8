// seedFirestore.js
import { db } from "./firebaseConfig";
import { collection, doc, setDoc } from "firebase/firestore";

// Function to seed Firestore with sample projects
export async function seedProjects() {
  const projectsRef = collection(db, "projects");

  // Example projects
  const sampleProjects = [
    {
      id: "abc123",
      name: "React Native App",
      tasks: ["Setup Firebase", "Create UI", "Test app"],
    },
    {
      id: "def456",
      name: "Accounting System",
      tasks: [],
    },
    {
      id: "ghi789",
      name: "Digital Marketing Site",
      tasks: ["Research SEO", "Design homepage"],
    },
  ];

  // Save them in Firestore
  for (let proj of sampleProjects) {
    await setDoc(doc(projectsRef, proj.id), {
      name: proj.name,
      tasks: proj.tasks,
    });
  }

  console.log("✅ Projects seeded into Firestore!");
}
