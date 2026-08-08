(async function(){
  const base = 'http://localhost:3000/api'
  const log = (tag, res) => console.log(tag, 'status', res.status)
  const json = async r => { try { return await r.json() } catch (e) { return await r.text() } }
  try {
    // Create a student
    let r = await fetch(base + '/students', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ name: 'Crud Student', email: `crud.student.${Date.now()}@example.com`, department: 'CS', batch: '2026' }) })
    console.log('\n-- STUDENT POST --'); log('student POST', r); const student = await json(r); console.log(student)
    const studentId = student?.data?.id

    // Create a teacher
    r = await fetch(base + '/teachers', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ name: 'Crud Teacher', email: `crud.teacher.${Date.now()}@example.com`, designation: 'Lecturer' }) })
    console.log('\n-- TEACHER POST --'); log('teacher POST', r); const teacher = await json(r); console.log(teacher)
    const teacherId = teacher?.data?.id

    // Create a course
    r = await fetch(base + '/courses', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ courseCode: `CRS${Date.now()}`, courseName: 'Crud Course', credits: 3, instructor: 'Crud Teacher' }) })
    console.log('\n-- COURSE POST --'); log('course POST', r); const course = await json(r); console.log(course)
    const courseId = course?.data?.id

    // Create a grade
    r = await fetch(base + '/grades', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ studentId, courseId, grade: 'A', marks: 95, gradePoints: 4.0, gpa: 4.00 }) })
    console.log('\n-- GRADE POST --'); log('grade POST', r); const grade = await json(r); console.log(grade)
    const gradeId = grade?.data?.id

    // Create attendance
    r = await fetch(base + '/attendance', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ studentId, courseId, date: new Date().toISOString(), status: 'present' }) })
    console.log('\n-- ATTENDANCE POST --'); log('attendance POST', r); const att = await json(r); console.log(att)
    const attId = att?.data?.id

    // GET lists
    r = await fetch(base + '/teachers'); log('GET teachers', r); console.log(await json(r))
    r = await fetch(base + '/courses'); log('GET courses', r); console.log(await json(r))
    r = await fetch(base + '/grades'); log('GET grades', r); console.log(await json(r))
    r = await fetch(base + '/attendance'); log('GET attendance', r); console.log(await json(r))

    // GET single
    r = await fetch(base + `/teachers/${teacherId}`); log('GET teacher by id', r); console.log(await json(r))
    r = await fetch(base + `/courses/${courseId}`); log('GET course by id', r); console.log(await json(r))
    r = await fetch(base + `/grades/${gradeId}`); log('GET grade by id', r); console.log(await json(r))
    r = await fetch(base + `/attendance/${attId}`); log('GET attendance by id', r); console.log(await json(r))

    // Update some
    r = await fetch(base + `/teachers/${teacherId}`, { method: 'PUT', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ name: 'Crud Teacher Updated' }) }); log('PUT teacher', r); console.log(await json(r))
    r = await fetch(base + `/courses/${courseId}`, { method: 'PUT', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ courseName: 'Crud Course Updated' }) }); log('PUT course', r); console.log(await json(r))
    r = await fetch(base + `/grades/${gradeId}`, { method: 'PUT', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ grade: 'A+' }) }); log('PUT grade', r); console.log(await json(r))
    r = await fetch(base + `/attendance/${attId}`, { method: 'PUT', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ status: 'absent', remarks: 'Updated via test' }) }); log('PUT attendance', r); console.log(await json(r))

    // DELETE cleanup
    r = await fetch(base + `/grades/${gradeId}`, { method: 'DELETE' }); log('DELETE grade', r); console.log(await json(r))
    r = await fetch(base + `/attendance/${attId}`, { method: 'DELETE' }); log('DELETE attendance', r); console.log(await json(r))
    r = await fetch(base + `/courses/${courseId}`, { method: 'DELETE' }); log('DELETE course', r); console.log(await json(r))
    r = await fetch(base + `/teachers/${teacherId}`, { method: 'DELETE' }); log('DELETE teacher', r); console.log(await json(r))
    r = await fetch(base + `/students/${studentId}`, { method: 'DELETE' }); log('DELETE student', r); console.log(await json(r))

    console.log('\nCRUD test finished')
  } catch (err) {
    console.error('Test failed', err)
  }
})();
