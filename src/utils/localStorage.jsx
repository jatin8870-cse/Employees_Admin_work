
const employees = [
  {
    id: 1,
    firstName: "Arjun",
    email: "rahul@gmail.com",
    password: "123",

    taskCount: {
      total: 3,
      active: 1,
      newTask: 2,
      completed: 3,
      failed: 1,
      accepted: 1,

    },

    tasks: [ 
       {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Design Homepage",
        description: "Create responsive homepage UI",
        date: "2026-02-15",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Fix Navbar Bug",
        description: "Resolve mobile navbar issue",
        date: "2026-02-05",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Client Meeting",
        description: "Project discussion with client",
        date: "2026-02-01",
        category: "Meeting"
      }
     ] // your same tasks
  },

  {
    id: 2,
    firstName: "Rohit",
    email: "aman@gmail.com",
    password: "123",

    taskCount: {
      total: 3,
      active: 2,
      newTask: 3,
      completed: 2,
      failed: 0,
      accepted: 1,
    },

    tasks: [ 
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Build Login Page",
        description: "Create login authentication UI",
        date: "2026-02-18",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "API Integration",
        description: "Connect frontend with backend",
        date: "2026-02-08",
        category: "Backend"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Update Dashboard",
        description: "Improve dashboard UI",
        date: "2026-02-20",
        category: "Design"
      }
     ]
  },

  {
    id: 3,
    firstName: "Sneha",
    email: "priya@gmail.com",
    password: "123",

    taskCount: {
      total: 3,
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
      accepted: 1,
    },

    tasks: [ 
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Write Documentation",
        description: "Prepare project documentation",
        date: "2026-02-03",
        category: "Documentation"
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Test Payment System",
        description: "Perform payment testing",
        date: "2026-02-22",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Deploy Website",
        description: "Deploy to production server",
        date: "2026-02-10",
        category: "Deployment"
      }
     ]
  },

  {
    id: 4,
    firstName: "Kavya",
    email: "neha@gmail.com",
    password: "123",

    taskCount: {
      total: 3,
      active: 2,
      newTask: 2,
      completed: 2,
      failed: 0,
      accepted: 1,
    },

    tasks: [ 
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Create Logo",
        description: "Design company logo",
        date: "2026-02-25",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Social Media Post",
        description: "Design Instagram banner",
        date: "2026-02-06",
        category: "Marketing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Banner Update",
        description: "Update homepage banner",
        date: "2026-02-19",
        category: "Design"
      }
     ]
  },

  {
    id: 5,
    firstName: "Manish",
    email: "vikas@gmail.com",
    password: "123",

    taskCount: {
      total: 3,
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
      accepted: 2,
    },

    tasks: [ 
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Database Setup",
        description: "Configure MongoDB database",
        date: "2026-02-16",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Bug Fixing",
        description: "Resolve reported bugs",
        date: "2026-02-07",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Server Maintenance",
        description: "Perform server health check",
        date: "2026-02-02",
        category: "Maintenance"
      }
     ]
  }
];





const admin = [
  {
    id: 1,
    email: "admin@gmail.com",
    password: "123"
  }
];


 
export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
}
export const getLocalStorage = () => {
  const employeesData = JSON.parse(localStorage.getItem("employees"));
  const adminData = JSON.parse(localStorage.getItem("admin"));
  
  return { employeesData,adminData };
}

