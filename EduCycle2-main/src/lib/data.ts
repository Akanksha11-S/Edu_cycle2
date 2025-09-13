

import type { User, Category, Product, WtbRequest, ProductCondition, Report } from './types';

let users: User[] = [
  { id: 'user1', name: 'Aarav Sharma', email: 'aarav@example.com', isVerified: true, role: 'seller', contactNumber: '9876543210' },
  { id: 'user2', name: 'Priya Patel', email: 'priya@example.com', isVerified: false, role: 'buyer' },
  { id: 'user3', name: 'Rohan Mehta', email: 'rohan@example.com', isVerified: true, role: 'seller', contactNumber: '8765432109' },
  { id: 'user4', name: 'Sanya Gupta', email: 'sanya@example.com', isVerified: true, role: 'buyer' },
  { id: 'user5', name: 'Rachel Green', email: 'rachel@example.com', isVerified: false, role: 'buyer' },
  { id: 'admin1', name: 'Akanksha', email: 'akanksha123@gmail.com', isVerified: true, role: 'admin' },
];

const categories: Category[] = [
  { id: 'cat1', name: 'Engineering Graphics' },
  { id: 'cat2', name: 'Calculators' },
  { id: 'cat3', name: 'Textbooks' },
  { id: 'cat4', name: 'Art Supplies' },
  { id: 'cat5', name: 'Notebooks' },
  { id: 'cat6', name: 'Desk Accessories' },
];

let products: Product[] = [
    {
    id: 'prod1',
    title: 'The Ultimate First-Year EG Starter Kit',
    description: 'Everything you need for your first day of EG lab! Includes an A1 drawing board, Omega mini drafter, a pair of large set squares, and 4 board clips.',
    price: 2100.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/201/400/600'],
    seller: users[0],
    createdAt: '2024-07-29T10:00:00Z',
    condition: 'Used',
    status: 'Active',
  },
  {
    id: 'prod2',
    title: 'Casio fx-991EX ClassWiz Calculator',
    description: 'The best non-programmable calculator for engineers. Solves everything from matrices to calculus. Used for two years but in mint condition with the slide-on cover. Absolute must-have.',
    price: 1100.00,
    category: categories[1], // Calculator
    images: ['https://picsum.photos/seed/202/400/600'],
    seller: users[2],
    createdAt: '2024-07-29T09:00:00Z',
    condition: 'New',
    status: 'Active',
  },
  {
    id: 'prod24',
    title: 'Casio fx-991EX ClassWiz Calculator',
    description: 'Slightly used fx-991EX. No scratches on the screen. Cover included. Works perfectly.',
    price: 900.00,
    category: categories[1], // Calculator
    images: ['https://picsum.photos/seed/224/400/600'],
    seller: users[0],
    createdAt: '2024-07-29T08:00:00Z',
    condition: 'Used',
    status: 'Active',
  },
  {
    id: 'prod3',
    title: 'Omega Mini Drafter (Student Edition)',
    description: 'The legendary Omega drafter, used for just one semester. In perfect working condition, no parallax error. Comes with the original blue plastic case.',
    price: 800.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/203/400/600'],
    seller: users[0],
    createdAt: '2024-07-28T18:00:00Z',
    condition: 'Refurbished',
    status: 'Sold',
    buyer: users[1]
  },
  {
    id: 'prod4',
    title: 'A1 Laminated Drawing Board',
    description: 'High-quality A1 size board with a laminated top for a perfectly smooth drawing surface. No scratches on the top. Essential for final submissions.',
    price: 1300.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/204/400/600'],
    seller: users[2],
    createdAt: '2024-07-28T15:30:00Z',
    condition: 'Used',
    status: 'Active',
  },
  {
    id: 'prod5',
    title: "'Engineering Drawing' by N.D. Bhatt",
    description: 'The literal bible for Engineering Graphics. This is the latest edition, used for one year. Good condition with no torn pages, just some light pencil marks.',
    price: 300.00,
    category: categories[2], // Textbook
    images: ['https://picsum.photos/seed/205/400/600'],
    seller: users[0],
    createdAt: '2024-07-28T12:00:00Z',
    condition: 'New',
    status: 'Active',
  },
  {
    id: 'prod25',
    title: "'Engineering Drawing' by N.D. Bhatt",
    description: 'Latest edition, almost new. No markings inside. Selling because I passed the subject!',
    price: 320.00,
    category: categories[2], // Textbook
    images: ['https://picsum.photos/seed/225/400/600'],
    seller: users[2],
    createdAt: '2024-07-28T11:00:00Z',
    condition: 'Used',
    status: 'Active',
  },
  {
    id: 'prod6',
    title: 'Staedtler Precision Mini Drafter',
    description: 'Slightly more premium Staedtler drafter with a super smooth movement. Used carefully for two semesters of machine drawing. A great deal.',
    price: 950.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/206/400/600'],
    seller: users[2],
    createdAt: '2024-07-27T14:00:00Z',
    condition: 'Refurbished',
    status: 'Active',
  },
  {
    id: 'prod7',
    title: 'Casio fx-82MS Scientific Calculator',
    description: 'The classic Casio calculator, perfect for first-year subjects and quick calculations. Works perfectly, selling because I upgraded to the 991EX.',
    price: 450.00,
    category: categories[1], // Calculator
    images: ['https://picsum.photos/seed/207/400/600'],
    seller: users[0],
    createdAt: '2024-07-27T11:00:00Z',
    condition: 'Used',
    status: 'Sold',
    buyer: users[3]
  },
  {
    id: 'prod8',
    title: 'Camlin A2 Wooden Drawing Board',
    description: 'Standard A2 size wooden board. Perfect for hostel rooms where an A1 is too big. Lightweight and easy to carry. Comes with clips.',
    price: 650.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/208/400/600'],
    seller: users[2],
    createdAt: '2024-07-26T20:00:00Z',
    condition: 'New',
    status: 'Active',
  },
  {
    id: 'prod9',
    title: '30cm Roller Scale',
    description: 'Standard 30cm roller scale for drawing parallel lines and hatching. The roller is smooth and the markings are clear. A true lifesaver for sheet work.',
    price: 120.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/209/400/600'],
    seller: users[0],
    createdAt: '2024-07-26T17:00:00Z',
    condition: 'Refurbished',
    status: 'Active',
  },
  {
    id: 'prod10',
    title: 'Large Set Squares (30-60 & 45 degrees)',
    description: 'A pair of large, clear set squares. No cracks or faded markings. These are the big ones you need to use with the drafter. Must-have for any kit.',
    price: 200.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/210/400/600'],
    seller: users[2],
    createdAt: '2024-07-26T13:00:00Z',
    condition: 'Used',
    status: 'Active',
  },
  {
    id: 'prod11',
    title: 'The Precision Drawing Kit',
    description: 'For students who want top-quality tools. This kit includes a Staedtler Mini Drafter, a Camlin technical compass set, and an Isomars circle stencil.',
    price: 1600.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/211/400/600'],
    seller: users[0],
    createdAt: '2024-07-25T16:00:00Z',
    condition: 'New',
    status: 'Active',
  },
  {
    id: 'prod12',
    title: 'Isomars Circle Master Stencil Template',
    description: 'Super useful Isomars template for drawing circles of all sizes quickly without a compass. Saves a ton of time during submissions.',
    price: 150.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/212/400/600'],
    seller: users[2],
    createdAt: '2024-07-25T11:45:00Z',
    condition: 'Refurbished',
    status: 'Sold',
    buyer: users[1]
  },
  {
    id: 'prod13',
    title: 'Camlin Technical Compass & Divider Set',
    description: 'Professional Camlin compass set with an extension bar for large circles and a matching divider. Comes in its original hard case.',
    price: 250.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/213/400/600'],
    seller: users[0],
    createdAt: '2024-07-24T09:30:00Z',
    condition: 'Used',
    status: 'Active',
  },
  {
    id: 'prod14',
    title: 'Staedtler Mars Technico 2mm Lead Holder',
    description: 'Premium 2mm clutch pencil for professional-quality line work. Has a great weight and grip. Includes a sharpener in the cap.',
    price: 400.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/214/400/600'],
    seller: users[2],
    createdAt: '2024-07-24T08:00:00Z',
    condition: 'New',
    status: 'Active',
  },
  {
    id: 'prod15',
    title: 'Set of 4 Metal Drawing Board Clips',
    description: 'Set of four sturdy metal clips to hold your sheet firmly on the drawing board. Everyone loses these, so it\'s good to have a spare set.',
    price: 100.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/215/400/600'],
    seller: users[0],
    createdAt: '2024-07-23T19:00:00Z',
    condition: 'Refurbished',
    status: 'Active',
  },
  {
    id: 'prod16',
    title: 'A1 Drawing Board Carrying Bag',
    description: 'Water-resistant cover for an A1 drawing board. Has a shoulder strap and handles. Protects your board from scratches and the Mumbai monsoon.',
    price: 350.00,
    category: categories[0], // EG
    images: ['https://picsum.photos/seed/216/400/600'],
    seller: users[2],
    createdAt: '2024-07-23T15:00:00Z',
    condition: 'Used',
    status: 'Active',
  },
  {
    id: 'prod17',
    title: "Artist's Loft Watercolor Pan Set",
    description: "A great starter set for watercolor enthusiasts. Includes 36 vibrant colors in a convenient travel case with a brush.",
    price: 750.00,
    category: categories[3], // Art Supplies
    images: ['https://picsum.photos/seed/217/400/600'],
    seller: users[0],
    createdAt: '2024-07-22T14:00:00Z',
    condition: 'New',
    status: 'Active',
  },
  {
    id: 'prod18',
    title: "Faber-Castell Drawing Pencils (Set of 12)",
    description: "High-quality graphite pencils ranging from 6B to 4H. Perfect for sketching, shading, and technical drawing. Lightly used.",
    price: 400.00,
    category: categories[3], // Art Supplies
    images: ['https://picsum.photos/seed/218/400/600'],
    seller: users[2],
    createdAt: '2024-07-22T11:00:00Z',
    condition: 'Refurbished',
    status: 'Active',
  },
  {
    id: 'prod19',
    title: "Classmate A4 Notebooks (Pack of 6)",
    description: "Unruled A4 size notebooks, pack of 6. Perfect for rough work, notes, and journaling. All notebooks are brand new and unused.",
    price: 280.00,
    category: categories[4], // Notebooks
    images: ['https://picsum.photos/seed/219/400/600'],
    seller: users[2],
    createdAt: '2024-07-21T18:00:00Z',
    condition: 'Used',
    status: 'Active',
  },
  {
    id: 'prod20',
    title: "Leather-bound Journal/Diary",
    description: "A beautiful and sturdy leather-bound journal with 200 unlined pages. Great for writing, sketching, or as a personal diary. Excellent condition.",
    price: 500.00,
    category: categories[4], // Notebooks
    images: ['https://picsum.photos/seed/220/400/600'],
    seller: users[0],
    createdAt: '2024-07-21T15:00:00Z',
    condition: 'New',
    status: 'Active',
  },
  {
    id: 'prod21',
    title: "Adjustable Metal Desk Lamp",
    description: "A modern, adjustable desk lamp with a sturdy metal base. Provides great lighting for late-night study sessions. Bulb included.",
    price: 900.00,
    category: categories[5], // Desk Accessories
    images: ['https://picsum.photos/seed/221/400/600'],
    seller: users[2],
    createdAt: '2024-07-20T16:00:00Z',
    condition: 'Refurbished',
    status: 'Sold',
    buyer: users[3]
  },
  {
    id: 'prod22',
    title: "Wooden Desk Organizer",
    description: "A stylish wooden organizer with multiple compartments for pens, notepads, and other stationery. Helps keep your desk tidy and clutter-free.",
    price: 600.00,
    category: categories[5], // Desk Accessories
    images: ['https://picsum.photos/seed/222/400/600'],
    seller: users[0],
    createdAt: '2024-07-20T13:00:00Z',
    condition: 'Used',
    status: 'Active',
  },
  {
    id: 'prod23',
    title: 'Casio fx-991EX ClassWiz Calculator',
    description: 'Selling my backup calculator. Barely used. It is in perfect condition and comes with the original box. A great deal for a powerful calculator.',
    price: 950.00,
    category: categories[1], // Calculator
    images: ['https://picsum.photos/seed/223/400/600'],
    seller: users[0],
    createdAt: '2024-07-30T11:00:00Z',
    condition: 'Used',
    status: 'Active',
  },
  {
    id: 'prod26',
    title: 'Casio fx-991EX ClassWiz Calculator',
    description: 'Brand new in box, never opened. Selling because I received it as a gift but already have one.',
    price: 1200.00,
    category: categories[1], // Calculator
    images: ['https://picsum.photos/seed/226/400/600'],
    seller: users[2],
    createdAt: '2024-07-30T14:00:00Z',
    condition: 'New',
    status: 'Active',
  },
  {
    id: 'prod27',
    title: 'Casio fx-991EX ClassWiz Calculator',
    description: 'Well-used but fully functional calculator. Has some minor scratches on the body but the screen is perfect. The cheapest deal you will find!',
    price: 850.00,
    category: categories[1], // Calculator
    images: ['https://picsum.photos/seed/227/400/600'],
    seller: users[0],
    createdAt: '2024-07-30T12:30:00Z',
    condition: 'Used',
    status: 'Active',
  }
];

let wtbRequests: WtbRequest[] = [
    { id: 'wtb1', keywords: 'Mini Drafter', description: 'Looking for an Omega or Staedtler mini drafter in good condition for my EG class.', user: users[1], createdAt: '2024-07-29T10:00:00Z', budget: 700 },
    { id: 'wtb2', keywords: 'N.D. Bhatt textbook', description: 'Need the "Engineering Drawing" textbook by N.D. Bhatt, any recent edition is fine.', user: users[3], createdAt: '2024-07-28T11:00:00Z', budget: 250 },
    { id: 'wtb3', keywords: 'fx-991EX Calculator', description: 'WTB a Casio fx-991EX ClassWiz calculator for my engineering exams. Must be in working condition.', user: users[0], createdAt: '2024-07-27T12:00:00Z', budget: 1000 },
    { id: 'wtb4', keywords: 'Watercolor set', description: 'Looking for a basic watercolor pan set for a beginner. Preferably Camlin or Faber-Castell.', user: users[1], createdAt: '2024-07-26T12:00:00Z', budget: 500 },
    { id: 'wtb7', keywords: 'N.D. Bhatt textbook', description: 'Looking for a clean copy of the N.D. Bhatt textbook for my cousin.', user: users[1], createdAt: '2024-07-31T09:00:00Z', budget: 500 },
    { id: 'wtb8', keywords: 'N.D. Bhatt textbook', description: 'I need a cheap, used copy of N.D. Bhatt. Don\'t care about the condition as long as all pages are there.', user: users[4], createdAt: '2024-07-31T10:00:00Z', budget: 300 },
    { id: 'wtb5', keywords: 'Desk lamp', description: 'Need a simple, functional desk lamp for studying. An adjustable neck would be great.', user: users[3], createdAt: '2024-07-25T14:00:00Z' },
    { id: 'wtb6', keywords: 'Casio Calculator', description: 'Any good condition Casio scientific calculator. fx-991EX or fx-82MS is fine.', user: users[1], createdAt: '2024-07-30T10:00:00Z', budget: 900 },
];

let reports: Report[] = [
  { id: 'rep1', reporter: users[1], reported: users[0], reason: 'Seller was unresponsive after I tried to contact them.', createdAt: '2024-07-28T12:00:00Z' },
  { id: 'rep2', reporter: users[3], reported: users[2], reason: 'Item was not as described in the listing. Condition was much worse.', createdAt: '2024-07-29T14:00:00Z' },
];

// In-memory state for bump feature cooldown
let lastBumpTime: Date | null = null;
const BUMP_COOLDOWN_MS = 60 * 60 * 1000; // 1 hour


export const getUsers = async (): Promise<User[]> => {
  await new Promise(resolve => setTimeout(resolve, 50)); // Simulate network delay
  return Promise.resolve(users);
};
export const getUserById = async (id: string): Promise<User | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 50));
  return Promise.resolve(users.find(u => u.id === id));
};
export const addUser = async (user: Omit<User, 'id'>): Promise<User> => {
  await new Promise(resolve => setTimeout(resolve, 50));
  const newUser: User = {
    ...user,
    id: `user${Date.now()}`,
  };
  users.push(newUser);
  return Promise.resolve(newUser);
}

export const updateUser = async (userId: string, data: Partial<User>): Promise<User | undefined> => {
    await new Promise(resolve => setTimeout(resolve, 50));
    const userIndex = users.findIndex(u => u.id === userId);
    if(userIndex > -1) {
        users[userIndex] = { ...users[userIndex], ...data };
        return Promise.resolve(users[userIndex]);
    }
    return Promise.resolve(undefined);
}

export const deleteUser = async (userId: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    const initialUserCount = users.length;
    
    // Remove user
    users = users.filter(u => u.id !== userId);

    // If no user was removed, return false
    if (users.length === initialUserCount) {
        return Promise.resolve(false);
    }
    
    // Remove products listed by the user
    products = products.filter(p => p.seller.id !== userId);

    // Un-assign buyer from products bought by the deleted user
    products = products.map(p => {
      if (p.buyer?.id === userId) {
        return { ...p, buyer: undefined, status: 'Active' }; // Make product active again
      }
      return p;
    });

    // Remove WTB requests by the user
    wtbRequests = wtbRequests.filter(r => r.user.id !== userId);
    
    // Remove reports by or against the user
    reports = reports.filter(r => r.reporter.id !== userId && r.reported.id !== userId);

    return Promise.resolve(true);
}

export const getCategories = async (): Promise<Category[]> => {
  await new Promise(resolve => setTimeout(resolve, 50));
  return Promise.resolve(categories);
};
export const getCategoryById = async (id: string): Promise<Category | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 50));
  return Promise.resolve(categories.find(c => c.id === id));
};
export const getProducts = async (): Promise<Product[]> => {
  await new Promise(resolve => setTimeout(resolve, 50));
  return Promise.resolve(products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
};
export const getProductById = async (id: string): Promise<Product | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 50));
  return Promise.resolve(products.find(p => p.id === id));
};
export const addProduct = async (product: Omit<Product, 'id' | 'images' | 'createdAt' | 'status'> & { images: string[] }): Promise<Product> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    const newProduct: Product = {
        ...product,
        id: `prod${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: 'Active',
    };
    products.unshift(newProduct);
    return Promise.resolve(newProduct);
}
export const deleteProduct = async (productId: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    const index = products.findIndex(p => p.id === productId);
    if (index > -1) {
        products.splice(index, 1);
        return Promise.resolve(true);
    }
    return Promise.resolve(false);
}

export const bumpProduct = async (productId: string): Promise<{ success: boolean; message?: string }> => {
    await new Promise(resolve => setTimeout(resolve, 100));

    const now = new Date();
    if (lastBumpTime && now.getTime() - lastBumpTime.getTime() < BUMP_COOLDOWN_MS) {
        const timeLeft = BUMP_COOLDOWN_MS - (now.getTime() - lastBumpTime.getTime());
        const minutesLeft = Math.ceil(timeLeft / (1000 * 60));
        return {
            success: false,
            message: `Another product was bumped recently. Please try again in ${minutesLeft} minute(s).`,
        };
    }

    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex > -1) {
        const product = products[productIndex];
        product.createdAt = now.toISOString();
        products.splice(productIndex, 1);
        products.unshift(product);
        lastBumpTime = now;
        return { success: true };
    }
    return { success: false, message: "Could not find the product to bump." };
}


export const getWtbRequests = async (): Promise<WtbRequest[]> => {
  await new Promise(resolve => setTimeout(resolve, 50));
  return Promise.resolve(wtbRequests.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
};
export const addWtbRequest = async (request: Omit<WtbRequest, 'id' | 'createdAt'>): Promise<WtbRequest> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    const newRequest: WtbRequest = {
        ...request,
        id: `wtb${wtbRequests.length + 1}`,
        createdAt: new Date().toISOString(),
    };
    wtbRequests.unshift(newRequest);
    return Promise.resolve(newRequest);
}
export const deleteWtbRequest = async (requestId: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    const index = wtbRequests.findIndex(r => r.id === requestId);
    if (index > -1) {
        wtbRequests.splice(index, 1);
        return Promise.resolve(true);
    }
    return Promise.resolve(false);
}


export const getReports = async (): Promise<Report[]> => {
  await new Promise(resolve => setTimeout(resolve, 50));
  return Promise.resolve(reports.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
};
export const addReport = async (report: Omit<Report, 'id' | 'createdAt'>): Promise<Report> => {
  await new Promise(resolve => setTimeout(resolve, 100));
  const newReport: Report = {
    ...report,
    id: `rep${reports.length + 1}`,
    createdAt: new Date().toISOString(),
  };
  reports.unshift(newReport);
  return Promise.resolve(newReport);
}
