export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  tools: string[];
  repo?: string;
  featured?: boolean;
  demo?: "parking" | "hospital";
  preview?: "field" | "accuracy" | "wallet";
  sections: [string, string][];
}

export const projects: Project[] = [
  {
    slug: "vehicle-parking-app",
    title: "Vehicle Parking App",
    demo: "parking",
    category: "Full-stack development",
    summary:
      "Automatically assigns the first free spot and calculates the fee from the time parked",
    tools: ["Python", "Flask", "SQLite", "Bootstrap"],
    featured: true,
    sections: [
      [
        "Assigning a spot",
        "I built a reservation flow that lets drivers choose a lot without having to search for an empty space. When a driver confirms a booking, Flask looks up the first available spot in that lot and records the start time",
      ],
      [
        "Calculating the fee",
        "When the driver releases the spot, the app multiplies the elapsed time in hours by the lot’s hourly rate. It rounds the charge to two decimal places, saves it in the driver’s reservation history and makes the spot available again",
      ],
      [
        "Managing capacity",
        "Administrators set each lot’s capacity and rate. The app creates the individual spots and gives administrators a summary of occupancy, reservations and revenue",
      ],
    ],
  },
  {
    slug: "hospital-management-app",
    title: "Hospital Management App",
    demo: "hospital",
    category: "Full-stack development",
    summary:
      "Checks both doctor and patient availability before booking a visit and sends daily reminders",
    tools: ["Vue.js", "Flask", "SQLite", "Celery", "Redis"],
    featured: true,
    sections: [
      [
        "Coordinating appointments",
        "I built separate views for patients, doctors and administrators. Patients can browse departments, check a doctor’s availability and book a visit. Doctors can review appointments and record treatment details",
      ],
      [
        "Checking both calendars",
        "A doctor can be free while the patient already has an appointment elsewhere. Before accepting a new booking, the Flask API checks both schedules for an existing appointment at the requested date and time",
      ],
      [
        "Running reports in the background",
        "I used Celery and Redis to handle daily reminders, monthly reports and CSV exports of patient history. These tasks run separately from the requests that load the appointment calendar",
      ],
    ],
  },
  {
    slug: "fieldsathi-ai",
    title: "FieldSathi AI",
    category: "Applied AI",
    summary:
      "An offline reporting tool that flags discrepancies between field notes, photos and work orders",
    tools: ["FastAPI", "React", "PostgreSQL", "Docker"],
    repo: "FieldSathi_AI",
    preview: "field",
    sections: [
      [
        "The problem",
        "Field workers can finish a site visit before they get a reliable connection. A supervisor reviewing the visit later may have to reconcile a recording, a photo and a work order by hand",
      ],
      [
        "How it works",
        "Our EY Techathon team built a prototype that captures the evidence offline. The application compares the sources and highlights conflicting information for a supervisor. The reviewer can inspect the originals and record a decision",
      ],
      [
        "What we tested",
        "We used a simulated solar survey to demonstrate the review flow. Testing with real recordings from different regions is still needed to assess speech recognition under field conditions",
      ],
    ],
  },
  {
    slug: "apple-leaf-classifier",
    title: "Apple Leaf Classifier",
    category: "Computer vision",
    summary:
      "A comparison of three image classifiers for identifying healthy leaves, apple rust and scab",
    tools: ["TensorFlow", "MobileNetV2", "Grad-CAM"],
    repo: "apple-leaf-disease-classification",
    preview: "accuracy",
    sections: [
      [
        "Training the models",
        "I worked with 1,730 apple leaf images. I trained a custom CNN, compared it with a frozen MobileNetV2 backbone, then fine-tuned the later layers while keeping batch normalization frozen",
      ],
      [
        "What changed",
        "On the exported test set, the custom CNN scored 50.77% accuracy. Frozen MobileNetV2 reached 88.85%. Fine-tuning brought that to 93.46%, or 243 correct predictions out of 260 images",
      ],
      [
        "Checking the predictions",
        "I used Grad-CAM to inspect which regions of each image influenced the model. An earlier academic report lists 91.15% accuracy. The repository documents the discrepancy, and the comparison here uses the exported metrics",
      ],
    ],
  },
  {
    slug: "digipay",
    title: "DigiPay",
    category: "Full-stack development",
    summary: "A campus wallet for students who can’t carry a phone to school",
    tools: ["Python", "Flask", "SQLAlchemy", "SQLite"],
    preview: "wallet",
    sections: [
      [
        "The constraint",
        "Students needed a way to pay for small purchases at school without carrying a phone. Parents needed to see where the money went",
      ],
      [
        "At the counter",
        "A student presents a code to the shopkeeper. The application records the purchase against the student’s wallet, updates the balance and keeps a receipt for later review",
      ],
      [
        "Who sees what",
        "I separated the parent, shopkeeper and school workflows. Parents can review purchases, shopkeepers can track sales and administrators can reconcile settlements",
      ],
    ],
  },
  {
    slug: "redrvfl",
    title: "Forecasting with RedRVFL",
    category: "Research",
    summary:
      "A proposal for weighting raw financial observations and recurrent features before ridge regression",
    tools: ["Python", "LSTM", "RVFL", "Ridge regression"],
    sections: [
      [
        "Research question",
        "At SRM University-AP, I explored how recurrent random vector functional link networks forecast financial time series. A direct connection preserves the original observations alongside the features extracted by the recurrent layers",
      ],
      [
        "The proposal",
        "I proposed a feature attention mechanism that learns how much weight to give the original inputs and the LSTM features. It passes the weighted features to the ridge regression output layer, preserving the direct input path",
      ],
      [
        "How I would evaluate it",
        "The next experiment would compare the original and proposed models on identical chronological splits, fitting preprocessing only on each training window. The effect on forecast accuracy remains an open question",
      ],
    ],
  },
  {
    slug: "graduate-robot",
    featured: true,
    title: "Graduate Robot",
    category: "Voice AI",
    summary:
      "A voice assistant that synchronizes a 3D character’s mouth movements with spoken replies",
    tools: ["React", "Three.js", "Groq"],
    repo: "manuscripts-robot",
    sections: [
      [
        "Conversation flow",
        "I wanted a user to ask follow-up questions without pressing the microphone button after every reply. The assistant moves from listening to speaking and starts listening again when its response ends",
      ],
      [
        "Matching sound to motion",
        "Words at the same volume can look different when spoken. I used a timed sequence of mouth shapes for sounds like “ah” and “oo” to animate the character throughout each reply",
      ],
    ],
  },
  {
    slug: "smart-mcq-solver",
    title: "Smart MCQ Solver",
    category: "Natural language processing",
    summary:
      "An NLP pipeline that ranks five possible answers and returns the three most likely choices",
    tools: ["Python", "Transformers", "FAISS"],
    repo: "DL-PROJECT",
    sections: [
      [
        "From text matching to retrieval",
        "For my IIT Madras deep learning project, I started with word overlap and Word2Vec similarity. I then explored dense embeddings, cross-encoder reranking and retrieval-augmented generation",
      ],
      [
        "Scoring the ranking",
        "I evaluated the answer order using MAP@3. With a single correct answer per question, first place scores one point, second place scores half a point and third place scores one third",
      ],
    ],
  },
];

export const featured = projects.filter((project) => project.preview || project.featured);
