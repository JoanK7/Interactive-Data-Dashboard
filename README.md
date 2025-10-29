# InsightFlow - Interactive Data Dashboard

A fully interactive employee performance dashboard built with **Vanilla JavaScript**, **HTML**, and **CSS** - no frameworks or libraries required.

## 🎯 Project Overview

This project demonstrates advanced DOM manipulation techniques to create a dynamic, real-time dashboard for tracking employee performance metrics. The application showcases how powerful vanilla JavaScript can be when combined with modern web APIs.

## ✨ Features

### 1. **Dynamic Table Rendering**
- Employees data is stored in a JavaScript array and rendered dynamically
- No static HTML tables - everything is generated via DOM APIs
- Uses `createElement()`, `appendChild()`, and `textContent`

### 2. **Interactive Sorting**
- Click any column header (Name, Role, Score) to sort
- Toggle between ascending and descending order
- Visual indicators show current sort state
- Instant DOM re-rendering on each sort

### 3. **Search & Filter**
- **Search bar**: Filter employees by name in real-time (as you type)
- **Role dropdown**: Filter by specific roles
- **Combined filters**: Both filters work together seamlessly
- Results update instantly without page reloads

### 4. **Inline Editing via Modal**
- Click "Edit" on any employee row
- Modal opens with current employee data
- Edit role and score fields
- **Validation**: Score must be 0-100
- Click outside modal or "Cancel" to close
- Changes immediately reflect in the table

### 5. **Add & Delete Employees**
- "Add Employee" button opens a modal form
- Form captures name, role, and score
- New employees are added to the array and table
- Each row has a "Delete" button
- Delete removes from both array and DOM
- Confirmation dialog prevents accidental deletions

### 6. **Visual Performance Highlighting**
Rows are color-coded based on performance scores:
- 🟢 **Green**: Score ≥ 85 (High performance)
- 🟡 **Yellow**: 70 ≤ Score < 85 (Medium performance)
- 🔴 **Red**: Score < 70 (Low performance)

Classes are applied dynamically based on data.

### 7. **Dynamic Summary Section**
Auto-updating statistics card showing:
- **Total Employees**: Current count
- **Average Score**: Calculated in real-time
- **Top Performer**: Highest scoring employee's name

Updates automatically after any data change (add, edit, delete).

## 🛠️ Technical Implementation

### DOM Manipulation Techniques Used
- `document.createElement()` - Creating all elements dynamically
- `appendChild()` - Building the DOM tree
- `textContent` & `innerHTML` - Setting content
- `classList.add/remove()` - Dynamic styling
- `addEventListener()` - Event handling
- `removeChild()` - Deleting elements

### Modular Function Architecture
```javascript
init()                  // Initialize dashboard
renderTable()           // Render employee table
updateSummary()         // Update statistics
openEditModal()         // Open edit modal
handleAddEmployee()     // Add new employee
deleteEmployee()        // Remove employee
validateEmployeeData()  // Form validation
getFilteredEmployees()  // Apply filters
sortEmployees()         // Sort data
```

### State Management
All application state is managed in JavaScript memory:
- `employees` array - Main data source
- `currentSort` object - Tracks sorting state
- `currentFilters` object - Tracks active filters
- No page reloads - everything updates dynamically

## 🚀 Getting Started

### Installation
1. Clone or download this repository
2. No build process or dependencies required!

### Running the Application
Simply open `index.html` in any modern web browser:
- Double-click the file, or
- Right-click → Open with → Your browser, or
- Use Live Server in VS Code

### File Structure
```
Interactive-Data-Dashboard/
│
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # Complete JavaScript logic
└── README.md           # This file
```

## 📋 Usage Guide

### Viewing Employees
- All employees are displayed in a table on page load
- Hover over rows for visual feedback
- Color coding indicates performance level

### Sorting
1. Click on "Name", "Role", or "Score" column headers
2. Click again to reverse sort order
3. Arrow indicators show current sort direction

### Searching & Filtering
1. **Search**: Type in the search box to filter by name
2. **Filter**: Select a role from the dropdown
3. **Clear**: Remove text or select "All Roles" to reset

### Adding an Employee
1. Click "+ Add Employee" button
2. Fill in all required fields:
   - Name (text)
   - Role (dropdown)
   - Score (0-100)
3. Click "Add Employee" to save
4. Validation prevents invalid data

### Editing an Employee
1. Click "Edit" button on any row
2. Modify role and/or score
3. Click "Save Changes"
4. Table updates immediately

### Deleting an Employee
1. Click "Delete" button on any row
2. Confirm the deletion
3. Employee is removed from table and data

## 🎨 Design Features

- **Gradient background** with modern purple theme
- **Smooth animations** on hover and interactions
- **Modal overlays** with backdrop blur effects
- **Responsive design** - works on mobile and desktop
- **Empty state** message when no results found
- **Form validation** with error messages

## 🔒 Technical Constraints Met

✅ **No frameworks or libraries** - Pure vanilla JavaScript  
✅ **DOM APIs only** - createElement, appendChild, addEventListener, etc.  
✅ **No page reloads** - All updates are dynamic  
✅ **Modular functions** - Clean, maintainable code  
✅ **State in JavaScript** - Arrays and objects manage data  
✅ **Complete functionality** - All requirements implemented  

## 🧪 Testing the Features

1. **Test Sorting**: Click each column header multiple times
2. **Test Search**: Type partial names (e.g., "Ali" for Alice)
3. **Test Filters**: Combine search + role filter
4. **Test Add**: Add an employee with different scores (try 95, 75, 50)
5. **Test Edit**: Modify scores to see color changes
6. **Test Delete**: Remove an employee and watch summary update
7. **Test Validation**: Try adding with score > 100 or < 0

## 📊 Sample Data

The dashboard comes pre-loaded with 4 employees:
- Alice Johnson - Developer - Score: 88 (Green)
- James Smith - Designer - Score: 73 (Yellow)
- Fatou Kamara - Project Manager - Score: 91 (Green)
- David Mwangi - QA Engineer - Score: 64 (Red)

## 🎓 Learning Outcomes

This project demonstrates:
- Advanced DOM manipulation
- Event-driven programming
- State management without frameworks
- Form validation
- Modal dialogs
- Dynamic styling
- Array operations (filter, sort, reduce)
- Functional programming patterns

## 📝 Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## 👥 Credits

Built for **InsightFlow Analytics Company** as part of a web development project showcasing pure JavaScript capabilities.

---

**No dependencies. No build tools. Just pure vanilla JavaScript magic! ✨**
