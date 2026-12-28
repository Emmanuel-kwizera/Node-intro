class Teacher {
    constructor(name, email, subject) {
        this.name = name;
        this.email = email;
        this.subject = subject;
    }

    toFirestore(){
        return{
            name: this.name,
            email: this.email,
            subject: this.subject
        }
    }
}

module.exports = Teacher;