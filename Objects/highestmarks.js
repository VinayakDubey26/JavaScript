const students = {
  rahul: { marks: [85, 92, 78] },
  aman: { marks: [90, 88, 91] },
  sneha: { marks: [70, 96, 82] },
  priya: { marks: [95, 90, 87] }
};


let highestAvg = 0;
let topStudent = '';
for (const student in students){
    const totalMarks = students[student].marks.reduce((a,b) => a + b,0);
    const avgMarks = totalMarks / students[student].marks.length;
    if (avgMarks > highestAvg){
        highestAvg = avgMarks;
        topStudent = student;
    }

}
console.log(`Top student: ${topStudent} with average marks: ${highestAvg}`);