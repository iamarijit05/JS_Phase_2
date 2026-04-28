course = {
    courseName: "JS in Hindi",
    price: 999,
    courseInstructor: "Arijit"
}

//destructuring of objects
  
//course.courseInstructor

//m
//const {courseInstructor} = course
//console.log(courseInstructor);

//m2

const {courseInstructor:cns} = course
console.log(cns)
