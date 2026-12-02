const form = document.getElementById('studentForm');
const rows = document.getElementById('studentRows');
const search = document.getElementById('search');
const count = document.getElementById('count');
const empty = document.getElementById('empty');

let students = [
  {name:'Aarav Sharma', id:'BCA-101', course:'BCA'},
  {name:'Priya Verma', id:'BCA-102', course:'BCA'},
  {name:'Rahul Singh', id:'MCA-201', course:'MCA'}
];

function renderStudents()
{
  const term = search.value.toLowerCase().trim();
  const filtered = students.filter
  (s =>
    `${s.name} ${s.id} ${s.course}`.toLowerCase().includes(term)
  );
  
  rows.innerHTML = '';
  filtered.forEach(student => {
    const tr = document.createElement('tr');
    [student.name, student.id, student.course].forEach(value => {
      const td = document.createElement('td');
      td.textContent = value;
      tr.appendChild(td);
    });

    const action = document.createElement('td');
    const button = document.createElement('button');
    button.textContent = 'Delete';
    button.className = 'delete';
    button.addEventListener('click', () => {
      students = students.filter(s => s.id !== student.id);
      renderStudents();
    });

    action.appendChild(button);
    tr.appendChild(action);
    rows.appendChild(tr);
  });

  count.textContent = `${filtered.length} student(s) shown • ${students.length} total`;
  empty.style.display = filtered.length ? 'none' : 'block';
}


form.addEventListener('submit', event => {
  event.preventDefault();

  const student = {
    name: document.getElementById('studentName').value.trim(),
    id: document.getElementById('studentId').value.trim(),
    course: document.getElementById('studentCourse').value.trim()
  };

  if (students.some(s => s.id.toLowerCase() === student.id.toLowerCase())) {
    alert('That Student ID already exists.');
    return;
  }
  
  students.push(student);
  form.reset();
  renderStudents();
});

search.addEventListener('input', renderStudents);
renderStudents();
