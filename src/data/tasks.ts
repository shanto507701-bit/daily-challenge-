export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface DayChallenge {
  day: number;
  tasks: Task[];
}

export const challengeData: DayChallenge[] = [
  {
    day: 1,
    tasks: [
      { id: "1-1", text: "সকালে ঘুম থেকে উঠেই ১ গ্লাস পানি পান করা", completed: false },
      { id: "1-2", text: "নিজের বিছানা গুছিয়ে ফেলা", completed: false }
    ]
  },
  {
    day: 2,
    tasks: [
      { id: "2-1", text: "১০ মিনিট বাইরে হাঁটাহাঁটি করা", completed: false },
      { id: "2-2", text: "পছন্দের কোনো ফল খাওয়া", completed: false }
    ]
  },
  {
    day: 3,
    tasks: [
      { id: "3-1", text: "৫ থেকে ১০টা Push-ups দেওয়া", completed: false },
      { id: "3-2", text: "পরিচিত ৩-৫ জনকে সালাম বা অভিবাদন জানানো", completed: false }
    ]
  },
  {
    day: 4,
    tasks: [
      { id: "4-1", text: "একটি সিদ্ধ ডিম খাওয়া", completed: false },
      { id: "4-2", text: "সারাদিনের খরচের হিসাব লিখে রাখা", completed: false }
    ]
  },
  {
    day: 5,
    tasks: [
      { id: "5-1", text: "১০টি নতুন ইংরেজি শব্দ শেখা", completed: false },
      { id: "5-2", text: "ঘুমানোর ১ ঘণ্টা আগে ফোন দূরে রাখা", completed: false }
    ]
  },
  {
    day: 6,
    tasks: [
      { id: "6-1", text: "ফোনের অপ্রয়োজনীয় অ্যাপ ডিলিট করা", completed: false },
      { id: "6-2", text: "পুরনো কোনো বন্ধুর খবর নেওয়া (কল/মেসেজ)", completed: false }
    ]
  },
  {
    day: 7,
    tasks: [
      { id: "7-1", text: "খুব সকালে উঠে বাইরে হাঁটতে যাওয়া", completed: false },
      { id: "7-2", text: "আজ ৩ জন মানুষের গুণগান বা প্রশংসা করা", completed: false }
    ]
  },
  {
    day: 8,
    tasks: [
      { id: "8-1", text: "ফেসওয়াশ দিয়ে মুখ ধুয়ে ফ্রেশ হওয়া", completed: false },
      { id: "8-2", text: "অতিরিক্ত ২ গ্লাস পানি পান করা", completed: false }
    ]
  },
  {
    day: 9,
    tasks: [
      { id: "9-1", text: "৫-১০ মিনিট লাইট স্ট্রেচিং করা", completed: false },
      { id: "9-2", text: "রাতে এক গ্লাস কুসুম গরম দুধ পান করা", completed: false }
    ]
  },
  {
    day: 10,
    tasks: [
      { id: "10-1", text: "প্রিয় গান শুনে নিজের রুমটা গুছিয়ে ফেলা", completed: false },
      { id: "10-2", text: "আজ সারাদিন বাইরের ভাজাপোড়া খাবার এড়িয়ে চলা", completed: false }
    ]
  },
  {
    day: 11,
    tasks: [
      { id: "11-1", text: 'আয়নার সামনে দাঁড়িয়ে নিজেকে বলো "আমি পারবো"', completed: false },
      { id: "11-2", text: "অন্তত ৩০ মিনিট ধর্মচর্চা বা সৃষ্টিকর্তাকে স্মরণ করা", completed: false }
    ]
  },
  {
    day: 12,
    tasks: [
      { id: "12-1", text: "১০-২০ মিনিট English Speaking প্র্যাকটিস করা", completed: false },
      { id: "12-2", text: "কাউকে সাহায্যের জন্য 'ধন্যবাদ' জানানো", completed: false }
    ]
  },
  {
    day: 13,
    tasks: [
      { id: "13-1", text: "আজ সারাদিন কোনো গালাগালি বা রাগ না করা", completed: false },
      { id: "13-2", text: "একটি ছোট চারাগাছ রোপণ করা (টবেও হতে পারে)", completed: false }
    ]
  },
  {
    day: 14,
    tasks: [
      { id: "14-1", text: "নিজের ময়লা কাপড়গুলো নিজে ধুয়ে ফেলা", completed: false },
      { id: "14-2", text: "পরিবারের সাথে একটি ইনডোর বা বোর্ড গেম খেলা", completed: false }
    ]
  },
  {
    day: 15,
    tasks: [
      { id: "15-1", text: "একজন অপরিচিত লোকের কাছে সময় বা ঠিকানা জিজ্ঞেস করা", completed: false },
      { id: "15-2", text: "ঠিক সময়ে দুপুরের খাবার খাওয়া", completed: false }
    ]
  },
  {
    day: 16,
    tasks: [
      { id: "16-1", text: "১৫-২০ মিনিট কোনো বই পড়া", completed: false },
      { id: "16-2", text: "নিজের নখ বা চুলের যত্ন নেওয়া (Self-grooming)", completed: false }
    ]
  },
  {
    day: 17,
    tasks: [
      { id: "17-1", text: "পুরনো বন্ধুর সাথে দেখা করে আড্ডা দেওয়া", completed: false },
      { id: "17-2", text: "আজ সারাদিন মেরুদণ্ড সোজা করে কনফিডেন্সের সাথে হাঁটা", completed: false }
    ]
  },
  {
    day: 18,
    tasks: [
      { id: "18-1", text: "চিনি বা মিষ্টিজাতীয় খাবার এড়িয়ে চলা", completed: false },
      { id: "18-2", text: "আজ অতিরিক্ত ২ গ্লাস পানি পান করা", completed: false }
    ]
  },
  {
    day: 19,
    tasks: [
      { id: "19-1", text: "বিকেলে কোথাও একা বা বন্ধুদের সাথে ঘুরতে যাওয়া", completed: false },
      { id: "19-2", text: "প্রিয় কোনো মানুষের সাথে মন খুলে কথা বলা", completed: false }
    ]
  },
  {
    day: 20,
    tasks: [
      { id: "20-1", text: "৩০ মিনিট কোনো আউটডোর গেম খেলা বা ব্যায়াম করা", completed: false },
      { id: "20-2", text: "নিজের প্রিয় কোনো খাবার এনজয় করা", completed: false }
    ]
  },
  {
    day: 21,
    tasks: [
      { id: "21-1", text: "অল্প পরিচিত কাউকে তার কুশল জিজ্ঞেস করা", completed: false },
      { id: "21-2", text: "মাঝারি সাইজের ২টা কলা খাওয়া", completed: false }
    ]
  },
  {
    day: 22,
    tasks: [
      { id: "22-1", text: "আজ সকালে অ্যালার্ম বাজার সাথে সাথে বিছানা ছাড়া", completed: false },
      { id: "22-2", text: "নতুন কোনো হেলদি খাবার (সালাদ) ট্রাই করা", completed: false }
    ]
  },
  {
    day: 23,
    tasks: [
      { id: "23-1", text: "১০ থেকে ২০টি Sit-ups দেওয়া", completed: false },
      { id: "23-2", text: "ডাস্টবিন ছাড়া কোথাও ময়লা না ফেলা", completed: false }
    ]
  },
  {
    day: 24,
    tasks: [
      { id: "24-1", text: "৫ মিনিট চোখ বন্ধ করে মেডিটেশন করা", completed: false },
      { id: "24-2", text: "গোসলের পর একদম পরিষ্কার ও ইস্ত্রি করা কাপড় পরা", completed: false }
    ]
  },
  {
    day: 25,
    tasks: [
      { id: "25-1", text: "আজ সারাদিনের কাজের একটি রুটিন বা To-Do List করা", completed: false },
      { id: "25-2", text: "কারো সাথে কথা বলার সময় মুখে হাসি রাখা", completed: false }
    ]
  },
  {
    day: 26,
    tasks: [
      { id: "26-1", text: "অযথা বসে না থেকে প্রোডাক্টিভ কিছু করা", completed: false },
      { id: "26-2", text: "কারো সাথে তর্কে না জড়ানো, বিনয়ী থাকা", completed: false }
    ]
  },
  {
    day: 27,
    tasks: [
      { id: "27-1", text: "একদম নতুন কোনো ব্যক্তির সাথে পরিচিত হওয়া", completed: false },
      { id: "27-2", text: "আজ সবার সাথে খুব ভালো ব্যবহার করা", completed: false }
    ]
  },
  {
    day: 28,
    tasks: [
      { id: "28-1", text: "গত ২৮ দিনে তোমার কী কী পরিবর্তন হয়েছে তা লেখা", completed: false },
      { id: "28-2", text: "নিজেকে ছোট কোনো ট্রিট দেওয়া", completed: false }
    ]
  },
  {
    day: 29,
    tasks: [
      { id: "29-1", text: "আগামীকালকের জন্য একটি বড় লক্ষ্য ঠিক করা", completed: false },
      { id: "29-2", text: "গত ৩০ দিনের চ্যালেঞ্জগুলো রিভাইজ করা", completed: false }
    ]
  },
  {
    day: 30,
    tasks: [
      { id: "30-1", text: "সোশ্যাল মিডিয়ায় চ্যালেঞ্জ কমপ্লিট হওয়ার পোস্ট দেওয়া", completed: false },
      { id: "30-2", text: "এই অর্জনের জন্য নিজেকে ধন্যবাদ জানানো", completed: false }
    ]
  }
];
