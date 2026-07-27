// 1. Broken conditional (1)

function checkAdult(age) {
  if ((age = 18)) {
    return "Adult";
  }
  return "Minor";
}
// console.log(checkAdult(15))

// solving the problem

function checkAdult(age) {
  if (age === 18) {
    return "Adult";
  }
  return "Minor";
}

console.log(checkAdult(13));

// 1. Broken conditional (2)

function canApply(age, hasNID) {
  if (age == 18 || hasNID) {
    return "Eligible";
  }

  return "Not Eligible";
}
// console.log(canApply(15, true));

// solving the problem

function canApply(age, hasNID) {
  if (age >= 18 && hasNID) {
    return "Eligible";
  }

  return "Not Eligible";
}
console.log(canApply(18, true));

/* 14-3: Broken Conditional (3) */

// Condition:
// - Scholarship: 90% or more attendance AND 80 or more assignment marks.
// - Final Exam: 80% or more attendance AND 50 or more assignment marks.
// - Otherwise, Not Eligible.

function canAttendFinalExam(attendance, assignmentMark) {
  if (attendance > 90 && assignmentMark > 80) {
    return "Eligible with Scholarship";
  } else if (attendance > 80 && assignmentMark > 50) {
    return "Eligible for Final Exam";
  } else {
    return "Not Eligible";
  }
}

// solving the problem

function canAttendFinalExam(attendance, assignmentMark) {
  if (attendance >= 90 && assignmentMark >= 80) {
    return "Eligible with Scholarship";
  } else if (attendance >= 80 && assignmentMark >= 50) {
    return "Eligible for Final Exam";
  } else {
    return "Not Eligible";
  }
}
