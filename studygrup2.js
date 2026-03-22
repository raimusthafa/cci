const students = [
  {
    name: "Raii",
    nim: "001",
    tugas: 80,
    uts: 75,
    uas: 85,
  },
  {
    name: "Budi",
    nim: "002",
    tugas: 60,
    uts: 65,
    uas: 70,
  },
];

function calculateFinalScore(student) {
  const finalScore =
    student.tugas * 0.3 +
    student.uts * 0.3 +
    student.uas * 0.4;

  return finalScore;
}

function getGrade(score) {
  if (score >= 85) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  if (score >= 50) return "D";
  return "E";
}

function generateReport(students) {
  let report = "";

  students.forEach((student, index) => {
    const finalScore = calculateFinalScore(student);
    const grade = getGrade(finalScore);

    report += `
==============================
Mahasiswa ke-${index + 1}
Nama       : ${student.name}
NIM        : ${student.nim}
Nilai Tugas: ${student.tugas}
Nilai UTS  : ${student.uts}
Nilai UAS  : ${student.uas}
------------------------------
Nilai Akhir: ${finalScore.toFixed(2)}
Grade      : ${grade}
==============================
`;
  });

  return report;
}

const result = generateReport(students);
console.log(result);