const employees = [
  {
    id: 1,
    firstName: "Ravi",
    email: "employee1@example.com",
    password: "123",
    newTaskCount: 2,
    completedCount: 2,
    failedCount: 2,
    activeCount: 2,
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Fix navbar issue",
        description: "Resolve alignment issue in navbar",
        date: "2025-06-26",
        category: "frontend"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: true,
        completed: true,
        failed: false,
        title: "Update login API",
        description: "Secure login endpoint with JWT",
        date: "2025-06-20",
        category: "backend"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Write test cases",
        description: "Write unit tests for user module",
        date: "2025-06-18",
        category: "testing"
      }
    ]
  },
  {
    id: 2,
    firstName: "Anjali",
    email: "employee2@example.com",
    password: "123",
    activeCount: 1,
    newTaskCount: 1,
    completedCount: 1,
    failedCount: 0,
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Create dashboard UI",
        description: "Design the dashboard using Tailwind CSS",
        date: "2025-06-27",
        category: "frontend"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Build report feature",
        description: "Add PDF export functionality",
        date: "2025-06-22",
        category: "backend"
      }
    ]
  },
  {
    id: 3,
    firstName: "Vikram",
    email: "employee3@example.com",
    password: "123",
    activeCount: 1,
    newTaskCount: 1,
    completedCount: 1,
    failedCount: 1,
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Design landing page",
        description: "Create a modern landing page layout",
        date: "2025-06-25",
        category: "frontend"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Refactor auth module",
        description: "Improve code structure and reuse",
        date: "2025-06-19",
        category: "backend"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Implement dark mode",
        description: "Add theme toggle functionality",
        date: "2025-06-21",
        category: "frontend"
      }
    ]
  },
  {
    id: 4,
    firstName: "Priya",
    email: "employee4@example.com",
    password: "123",
    activeCount: 1,
    newTaskCount: 0,
    completedCount: 1,
    failedCount: 1,
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Integrate payment gateway",
        description: "Use Razorpay API",
        date: "2025-06-26",
        category: "backend"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Fix form validations",
        description: "Improve client-side validation",
        date: "2025-06-20",
        category: "frontend"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Setup CI/CD pipeline",
        description: "Automate deployment with GitHub Actions",
        date: "2025-06-15",
        category: "devops"
      }
    ]
  },
  {
    id: 5,
    firstName: "Amit",
    email: "employee5@example.com",
    password: "123",
    activeCount: 1,
    newTaskCount: 1,
    completedCount: 1,
    failedCount: 1,
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Build notification system",
        description: "Create real-time alerts using socket.io",
        date: "2025-06-27",
        category: "backend"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Improve SEO",
        description: "Optimize meta tags and content",
        date: "2025-06-22",
        category: "frontend"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Add multilingual support",
        description: "Integrate i18n for English and Hindi",
        date: "2025-06-18",
        category: "frontend"
      }
    ]
  }
];


const admin = [
  {
    id: 1,
    email: "admin@me.com",
    password: "123",
    firstName: "admin",
  }
];



export const setLocalStorage = ()=>{
localStorage.setItem('employees', JSON.stringify(employees))
localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
   if (!employees || !admin) {
        setLocalStorage();
        return {employees, admin};
    
   }


    return {employees,admin}
    
    

    
    
}