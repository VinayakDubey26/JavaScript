const students = {
  rahul: { subjects: ['Math', 'Science', 'English', 'History'] },
  aman: { subjects: ['Math', 'English'] },
  sneha: { subjects: ['Math', 'Science', 'English'] },
  priya: { subjects: ['Science', 'English', 'Geography'] }
};

const mandatory = ['Math', 'Science', 'English'];

const passedAll = [];
for (const student in students){
    if (mandatory.every(sub => students[students].subjects.includes(sub))){
         passedAll.push(student);
    }
}