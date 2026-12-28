class Student {
    constructor(name, age, grade, active = true){
        this.name = name;
        this.age = age;
        this.grade = grade;
        this.active = active;   
    }

    toFirestore(){
        return{
            name: this.name,
            age: this.age,
            grade: this.grade,
            active: this.active
        }
    }
}

module.exports = Student;