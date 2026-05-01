import { Job, UserProfile, Proposal, Message, Conversation } from '../types';

const STORAGE_KEYS = {
  USERS: 'ug_users',
  JOBS: 'ug_jobs',
  PROPOSALS: 'ug_proposals',
  MESSAGES: 'ug_messages',
  CONVERSATIONS: 'ug_conversations',
  CURRENT_USER: 'ug_auth_user'
};

const getFromStorage = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

const saveToStorage = <T>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initial Mock Data
const INITIAL_USERS: UserProfile[] = [
  {
    id: 'u1',
    email: 'client@example.com',
    fullName: 'David Mukasa',
    role: 'client',
    bio: 'Business owner in Kampala looking for tech talent.',
    skills: [],
    rating: 5,
    createdAt: Date.now(),
    verified: true
  },
  {
    id: 'u2',
    email: 'freelancer@example.com',
    fullName: 'Sarah Namono',
    role: 'freelancer',
    bio: 'Fullstack developer specialized in React and Node.js.',
    skills: ['React', 'TypeScript', 'Node.js'],
    rating: 4.8,
    createdAt: Date.now(),
    verified: true
  }
];

const INITIAL_JOBS: Job[] = [
  {
    id: 'j1',
    title: 'E-commerce Website for Boutique',
    description: 'We need a modern website for our fashion boutique in Entebbe. Must support mobile money payments (MTN/Airtel). The site should be responsive and feature a product gallery, cart, and checkout flow.',
    budget: 1500000,
    category: 'Web Development',
    postedBy: 'u1',
    status: 'open',
    createdAt: Date.now() - 86400000,
    clientName: 'David Mukasa'
  },
  {
    id: 'j2',
    title: 'Logo Design for New Cafe',
    description: 'Looking for a creative designer to create a brand identity for a new coffee shop in Kampala. We need a logo, color palette, and menu design that feels local and welcoming.',
    budget: 300000,
    category: 'Graphic Design',
    postedBy: 'u1',
    status: 'open',
    createdAt: Date.now() - 43200000,
    clientName: 'David Mukasa'
  },
  {
    id: 'j3',
    title: 'Academic Writing for Research Paper',
    description: 'Require assistance with data analysis and literature review for a research project on sustainable agriculture in Uganda. Must have prior experience in academic writing.',
    budget: 450000,
    category: 'Writing',
    postedBy: 'u1',
    status: 'open',
    createdAt: Date.now() - 21600000,
    clientName: 'David Mukasa'
  },
  {
    id: 'j4',
    title: 'Social Media Management for NGO',
    description: 'Help manage our Facebook and Twitter accounts to increase engagement for our community projects in Gulu. Focus on storytelling and local impact.',
    budget: 600000,
    category: 'Marketing',
    postedBy: 'u1',
    status: 'open',
    createdAt: Date.now() - 100000000,
    clientName: 'David Mukasa'
  },
  {
    id: 'j5',
    title: 'Campus Food Delivery App',
    description: 'A student-led project to build a simple food delivery app for Makerere University. Need someone with React Native or Flutter experience.',
    budget: 1200000,
    category: 'Campus Gigs',
    postedBy: 'u3',
    status: 'open',
    createdAt: Date.now() - 172800000,
    clientName: 'John Bosco'
  }
];

export const db = {
  users: {
    getAll: () => getFromStorage<UserProfile[]>(STORAGE_KEYS.USERS, INITIAL_USERS),
    getById: (id: string) => db.users.getAll().find(u => u.id === id),
    update: (user: UserProfile) => {
      const users = db.users.getAll();
      const index = users.findIndex(u => u.id === user.id);
      if (index !== -1) {
        users[index] = user;
        saveToStorage(STORAGE_KEYS.USERS, users);
      }
    },
    add: (user: UserProfile) => {
      const users = db.users.getAll();
      users.push(user);
      saveToStorage(STORAGE_KEYS.USERS, users);
    }
  },
  jobs: {
    getAll: () => getFromStorage<Job[]>(STORAGE_KEYS.JOBS, INITIAL_JOBS),
    getById: (id: string) => db.jobs.getAll().find(j => j.id === id),
    add: (job: Job) => {
      const jobs = db.jobs.getAll();
      jobs.push(job);
      saveToStorage(STORAGE_KEYS.JOBS, jobs);
      return job;
    },
    update: (job: Job) => {
      const jobs = db.jobs.getAll();
      const index = jobs.findIndex(j => j.id === job.id);
      if (index !== -1) {
        jobs[index] = job;
        saveToStorage(STORAGE_KEYS.JOBS, jobs);
      }
    }
  },
  proposals: {
    getAll: () => getFromStorage<Proposal[]>(STORAGE_KEYS.PROPOSALS, []),
    getByJobId: (jobId: string) => db.proposals.getAll().filter(p => p.jobId === jobId),
    getByFreelancerId: (freelancerId: string) => db.proposals.getAll().filter(p => p.freelancerId === freelancerId),
    add: (proposal: Proposal) => {
      const proposals = db.proposals.getAll();
      proposals.push(proposal);
      saveToStorage(STORAGE_KEYS.PROPOSALS, proposals);
    }
  },
  auth: {
    getCurrentUser: () => getFromStorage<UserProfile | null>(STORAGE_KEYS.CURRENT_USER, null),
    setCurrentUser: (user: UserProfile | null) => saveToStorage(STORAGE_KEYS.CURRENT_USER, user),
    login: (email: string) => {
      const users = db.users.getAll();
      const user = users.find(u => u.email === email);
      if (user) {
        db.auth.setCurrentUser(user);
        return user;
      }
      return null;
    },
    logout: () => db.auth.setCurrentUser(null)
  },
  messages: {
    getByConversation: (conversationId: string) => 
      getFromStorage<Message[]>(STORAGE_KEYS.MESSAGES, []).filter(m => m.conversationId === conversationId),
    add: (message: Message) => {
      const messages = getFromStorage<Message[]>(STORAGE_KEYS.MESSAGES, []);
      messages.push(message);
      saveToStorage(STORAGE_KEYS.MESSAGES, messages);
      
      // Update conversation last message
      const convs = db.conversations.getAll();
      const conv = convs.find(c => c.id === message.conversationId);
      if (conv) {
        conv.lastMessage = message.text;
        conv.updatedAt = Date.now();
        db.conversations.update(conv);
      }
    }
  },
  conversations: {
    getAll: () => getFromStorage<Conversation[]>(STORAGE_KEYS.CONVERSATIONS, []),
    getByUser: (userId: string) => db.conversations.getAll().filter(c => c.participants.includes(userId)),
    getOrCreate: (userA: string, userB: string) => {
      const convs = db.conversations.getAll();
      let conv = convs.find(c => c.participants.includes(userA) && c.participants.includes(userB));
      if (!conv) {
        conv = {
          id: `conv_${Date.now()}`,
          participants: [userA, userB],
          updatedAt: Date.now()
        };
        convs.push(conv);
        saveToStorage(STORAGE_KEYS.CONVERSATIONS, convs);
      }
      return conv;
    },
    update: (conv: Conversation) => {
      const convs = db.conversations.getAll();
      const index = convs.findIndex(c => c.id === conv.id);
      if (index !== -1) {
        convs[index] = conv;
        saveToStorage(STORAGE_KEYS.CONVERSATIONS, convs);
      }
    }
  }
};
