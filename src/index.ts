type Student = {
  name: string;
  age: number;
  isEnrolled: boolean;
  courses: string[];
  scores: number[];
  info: [string, number, boolean];
};

const student1: Student = {
  name: "Robiul",
  age: 21,
  isEnrolled: true,
  courses: ["JavaScript", "TypeScript"],
  scores: [90, 95],
  info: ["Robiul", 21, true],
};

const student2: Student = {
  name: "Abir",
  age: 21,
  isEnrolled: false,
  courses: [],
  scores: [],
  info: ["Abir", 21, false],
};

function displayStudent(student: Student): void {
  console.log(`Name: ${student.name}`);
  console.log(`Age: ${student.age}`);
  console.log(`IsEnrolled: ${student.isEnrolled}`);
  console.log(`Courses: ${student.courses}`);
  console.log(`Scores: ${student.scores}`);
  console.log(`Info: ${student.info}`);
}

displayStudent(student1);
displayStudent(student2);
