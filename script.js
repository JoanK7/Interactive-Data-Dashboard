// Employee data array
let employees = [
    { id: 1, name: "Alice Johnson", role: "Developer", score: 88 },
    { id: 2, name: "James Smith", role: "Designer", score: 73 },
    { id: 3, name: "Fatou Kamara", role: "Project Manager", score: 91 },
    { id: 4, name: "David Mwangi", role: "QA Engineer", score: 64 }
];

// State management
let currentSort = { column: null, direction: 'asc' };
let currentFilters = { search: '', role: '' };
let nextId = 5; // For generating unique IDs

// Initialize the dashboard
function init() {
    renderTable();
    updateSummary();
    attachEventListeners();
}

// Attach event listeners
function attachEventListeners() {
    const searchInput = document.getElementById('searchInput');
    const roleFilter = document.getElementById('roleFilter');
    const addEmployeeBtn = document.getElementById('addEmployeeBtn');

    searchInput.addEventListener('input', handleSearchInput);
    roleFilter.addEventListener('change', handleRoleFilter);
    addEmployeeBtn.addEventListener('click', openAddEmployeeModal);
}

// Handle search input
function handleSearchInput(e) {
    currentFilters.search = e.target.value.toLowerCase();
    renderTable();
}

// Handle role filter
function handleRoleFilter(e) {
    currentFilters.role = e.target.value;
    renderTable();
}

// Get filtered employees
function getFilteredEmployees() {
    return employees.filter(employee => {
        const matchesSearch = employee.name.toLowerCase().includes(currentFilters.search);
        const matchesRole = currentFilters.role === '' || employee.role === currentFilters.role;
        return matchesSearch && matchesRole;
    });
}

// Sort employees
function sortEmployees(employeesList, column, direction) {
    return [...employeesList].sort((a, b) => {
        let aVal = a[column];
        let bVal = b[column];

        // Convert to lowercase for string comparison
        if (typeof aVal === 'string') {
            aVal = aVal.toLowerCase();
            bVal = bVal.toLowerCase();
        }

        if (aVal < bVal) return direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return direction === 'asc' ? 1 : -1;
        return 0;
    });
}

// Render table
function renderTable() {
    const tableContainer = document.getElementById('tableContainer');
    tableContainer.innerHTML = ''; // Clear existing content

    let filteredEmployees = getFilteredEmployees();

    // Apply sorting if active
    if (currentSort.column) {
        filteredEmployees = sortEmployees(filteredEmployees, currentSort.column, currentSort.direction);
    }

    // Check if there are employees to display
    if (filteredEmployees.length === 0) {
        renderEmptyState(tableContainer);
        return;
    }

    // Create table
    const table = document.createElement('table');
    
    // Create table header
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    
    const columns = [
        { key: 'name', label: 'Name' },
        { key: 'role', label: 'Role' },
        { key: 'score', label: 'Score' },
        { key: 'actions', label: 'Actions' }
    ];

    columns.forEach(col => {
        const th = document.createElement('th');
        th.textContent = col.label;
        
        if (col.key !== 'actions') {
            th.classList.add('sortable');
            th.addEventListener('click', () => handleSort(col.key));
            
            // Add sort indicator
            if (currentSort.column === col.key) {
                th.classList.add(currentSort.direction === 'asc' ? 'sorted-asc' : 'sorted-desc');
            }
        }
        
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Create table body
    const tbody = document.createElement('tbody');
    
    filteredEmployees.forEach(employee => {
        const row = document.createElement('tr');
        
        // Apply performance-based styling
        const performanceClass = getPerformanceClass(employee.score);
        row.classList.add(performanceClass);

        // Name cell
        const nameCell = document.createElement('td');
        nameCell.textContent = employee.name;
        row.appendChild(nameCell);

        // Role cell
        const roleCell = document.createElement('td');
        roleCell.textContent = employee.role;
        row.appendChild(roleCell);

        // Score cell
        const scoreCell = document.createElement('td');
        scoreCell.textContent = employee.score;
        row.appendChild(scoreCell);

        // Actions cell
        const actionsCell = document.createElement('td');
        actionsCell.classList.add('actions');

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.classList.add('btn', 'btn-secondary');
        editBtn.addEventListener('click', () => openEditModal(employee));

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('btn', 'btn-danger');
        deleteBtn.addEventListener('click', () => deleteEmployee(employee.id));

        actionsCell.appendChild(editBtn);
        actionsCell.appendChild(deleteBtn);
        row.appendChild(actionsCell);

        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    tableContainer.appendChild(table);
}

// Get performance class based on score
function getPerformanceClass(score) {
    if (score >= 85) return 'performance-high';
    if (score >= 70) return 'performance-medium';
    return 'performance-low';
}

// Render empty state
function renderEmptyState(container) {
    const emptyDiv = document.createElement('div');
    emptyDiv.classList.add('empty-state');
    
    const icon = document.createElement('div');
    icon.classList.add('empty-state-icon');
    icon.textContent = '📊';
    
    const text = document.createElement('div');
    text.classList.add('empty-state-text');
    text.textContent = 'No employees found';
    
    emptyDiv.appendChild(icon);
    emptyDiv.appendChild(text);
    container.appendChild(emptyDiv);
}

// Handle sorting
function handleSort(column) {
    if (currentSort.column === column) {
        // Toggle direction
        currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
    } else {
        // New column, default to ascending
        currentSort.column = column;
        currentSort.direction = 'asc';
    }
    renderTable();
}

// Update summary section
function updateSummary() {
    const summarySection = document.getElementById('summarySection');
    summarySection.innerHTML = '';

    const title = document.createElement('h2');
    title.textContent = 'Performance Summary';
    summarySection.appendChild(title);

    const statsGrid = document.createElement('div');
    statsGrid.classList.add('stats-grid');

    // Total employees
    const totalCard = createStatCard('Total Employees', employees.length);
    statsGrid.appendChild(totalCard);

    // Average score
    const avgScore = employees.length > 0 
        ? (employees.reduce((sum, emp) => sum + emp.score, 0) / employees.length).toFixed(1)
        : 0;
    const avgCard = createStatCard('Average Score', avgScore);
    statsGrid.appendChild(avgCard);

    // Top performer
    const topPerformer = employees.length > 0
        ? employees.reduce((max, emp) => emp.score > max.score ? emp : max, employees[0])
        : null;
    const topPerformerName = topPerformer ? topPerformer.name : 'N/A';
    const topCard = createStatCard('Top Performer', topPerformerName);
    statsGrid.appendChild(topCard);

    summarySection.appendChild(statsGrid);
}

// Create stat card
function createStatCard(label, value) {
    const card = document.createElement('div');
    card.classList.add('stat-card');

    const labelDiv = document.createElement('div');
    labelDiv.classList.add('stat-label');
    labelDiv.textContent = label;

    const valueDiv = document.createElement('div');
    valueDiv.classList.add('stat-value');
    valueDiv.textContent = value;

    card.appendChild(labelDiv);
    card.appendChild(valueDiv);

    return card;
}

// Open add employee modal
function openAddEmployeeModal() {
    const modal = createModal('Add Employee');
    
    const form = document.createElement('form');
    form.id = 'addEmployeeForm';

    // Name field
    const nameGroup = createFormGroup('name', 'Name', 'text', '', true);
    form.appendChild(nameGroup);

    // Role field
    const roleGroup = createFormGroup('role', 'Role', 'select', '', true, [
        'Developer',
        'Designer',
        'Project Manager',
        'QA Engineer'
    ]);
    form.appendChild(roleGroup);

    // Score field
    const scoreGroup = createFormGroup('score', 'Score', 'number', '', true);
    form.appendChild(scoreGroup);

    modal.appendChild(form);

    // Actions
    const actions = document.createElement('div');
    actions.classList.add('modal-actions');

    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = 'Cancel';
    cancelBtn.type = 'button';
    cancelBtn.classList.add('btn', 'btn-cancel');
    cancelBtn.addEventListener('click', closeModal);

    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'Add Employee';
    saveBtn.type = 'button';
    saveBtn.classList.add('btn', 'btn-save');
    saveBtn.addEventListener('click', handleAddEmployee);

    actions.appendChild(cancelBtn);
    actions.appendChild(saveBtn);
    modal.appendChild(actions);

    showModal(modal);
}

// Handle add employee
function handleAddEmployee() {
    const form = document.getElementById('addEmployeeForm');
    const name = form.querySelector('#name').value.trim();
    const role = form.querySelector('#role').value;
    const score = parseInt(form.querySelector('#score').value);

    // Validate
    const validation = validateEmployeeData(name, role, score);
    if (!validation.valid) {
        showValidationErrors(form, validation.errors);
        return;
    }

    // Add employee
    const newEmployee = {
        id: nextId++,
        name,
        role,
        score
    };

    employees.push(newEmployee);
    renderTable();
    updateSummary();
    closeModal();
}

// Open edit modal
function openEditModal(employee) {
    const modal = createModal('Edit Employee');
    
    const form = document.createElement('form');
    form.id = 'editEmployeeForm';

    // Name field (readonly)
    const nameGroup = createFormGroup('name', 'Name', 'text', employee.name, false);
    const nameInput = nameGroup.querySelector('input');
    nameInput.readOnly = true;
    nameInput.style.backgroundColor = '#f7fafc';
    form.appendChild(nameGroup);

    // Role field
    const roleGroup = createFormGroup('role', 'Role', 'select', employee.role, true, [
        'Developer',
        'Designer',
        'Project Manager',
        'QA Engineer'
    ]);
    form.appendChild(roleGroup);

    // Score field
    const scoreGroup = createFormGroup('score', 'Score', 'number', employee.score, true);
    form.appendChild(scoreGroup);

    modal.appendChild(form);

    // Actions
    const actions = document.createElement('div');
    actions.classList.add('modal-actions');

    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = 'Cancel';
    cancelBtn.type = 'button';
    cancelBtn.classList.add('btn', 'btn-cancel');
    cancelBtn.addEventListener('click', closeModal);

    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'Save Changes';
    saveBtn.type = 'button';
    saveBtn.classList.add('btn', 'btn-save');
    saveBtn.addEventListener('click', () => handleEditEmployee(employee.id));

    actions.appendChild(cancelBtn);
    actions.appendChild(saveBtn);
    modal.appendChild(actions);

    showModal(modal);
}

// Handle edit employee
function handleEditEmployee(employeeId) {
    const form = document.getElementById('editEmployeeForm');
    const role = form.querySelector('#role').value;
    const score = parseInt(form.querySelector('#score').value);

    // Validate
    const validation = validateEmployeeData('Valid Name', role, score);
    if (!validation.valid) {
        showValidationErrors(form, validation.errors);
        return;
    }

    // Update employee
    const employee = employees.find(emp => emp.id === employeeId);
    if (employee) {
        employee.role = role;
        employee.score = score;
        renderTable();
        updateSummary();
        closeModal();
    }
}

// Delete employee
function deleteEmployee(employeeId) {
    if (confirm('Are you sure you want to delete this employee?')) {
        employees = employees.filter(emp => emp.id !== employeeId);
        renderTable();
        updateSummary();
    }
}

// Validate employee data
function validateEmployeeData(name, role, score) {
    const errors = {};
    let valid = true;

    if (!name || name.trim() === '') {
        errors.name = 'Name is required';
        valid = false;
    }

    if (!role || role.trim() === '') {
        errors.role = 'Role is required';
        valid = false;
    }

    if (isNaN(score) || score < 0 || score > 100) {
        errors.score = 'Score must be a number between 0 and 100';
        valid = false;
    }

    return { valid, errors };
}

// Show validation errors
function showValidationErrors(form, errors) {
    // Clear previous errors
    const existingErrors = form.querySelectorAll('.error-message');
    existingErrors.forEach(err => err.remove());
    
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => input.classList.remove('error'));

    // Show new errors
    Object.keys(errors).forEach(field => {
        const input = form.querySelector(`#${field}`);
        if (input) {
            input.classList.add('error');
            
            const errorMsg = document.createElement('div');
            errorMsg.classList.add('error-message');
            errorMsg.textContent = errors[field];
            
            input.parentElement.appendChild(errorMsg);
        }
    });
}

// Create form group
function createFormGroup(id, label, type, value = '', required = false, options = []) {
    const group = document.createElement('div');
    group.classList.add('form-group');

    const labelEl = document.createElement('label');
    labelEl.setAttribute('for', id);
    labelEl.textContent = label + (required ? ' *' : '');
    group.appendChild(labelEl);

    let input;
    if (type === 'select') {
        input = document.createElement('select');
        
        // Add placeholder option
        const placeholderOption = document.createElement('option');
        placeholderOption.value = '';
        placeholderOption.textContent = `Select ${label}`;
        input.appendChild(placeholderOption);
        
        options.forEach(opt => {
            const option = document.createElement('option');
            option.value = opt;
            option.textContent = opt;
            if (opt === value) option.selected = true;
            input.appendChild(option);
        });
    } else {
        input = document.createElement('input');
        input.type = type;
        input.value = value;
        
        if (type === 'number') {
            input.min = '0';
            input.max = '100';
        }
    }

    input.id = id;
    input.name = id;
    if (required) input.required = true;

    group.appendChild(input);
    return group;
}

// Create modal
function createModal(title) {
    const modal = document.createElement('div');
    modal.classList.add('modal');

    const titleEl = document.createElement('h2');
    titleEl.textContent = title;
    modal.appendChild(titleEl);

    return modal;
}

// Show modal
function showModal(modal) {
    const modalContainer = document.getElementById('modalContainer');
    modalContainer.innerHTML = '';

    const overlay = document.createElement('div');
    overlay.classList.add('modal-overlay');
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeModal();
        }
    });

    overlay.appendChild(modal);
    modalContainer.appendChild(overlay);
}

// Close modal
function closeModal() {
    const modalContainer = document.getElementById('modalContainer');
    modalContainer.innerHTML = '';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', init);
