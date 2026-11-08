function multiplyValue (value: number, multiplier?:number):number{
    if(multiplier !== undefined){
        return value * multiplier;
    }
    return value * 2;

}

function processInput(value:string | number | boolean): string | number | boolean {
    if(typeof value === "string"){
        return value.trim().toLowerCase();
    }else if
        (typeof value === "number") {
            return value * 10;
        }else {
            return value ? "Active": "Inactive";
        }
               
}


function  formatCoordinate ( coordinate: readonly [number, number, string]): string {
    const latitude = coordinate[0];
  const longitude = coordinate[1];
  const locationName = coordinate[2];

  return `Location: ${locationName} (${latitude}, ${longitude})`;
}


function concatenateArrays<T>(...arrays: T[][]): T[] {
  let result: T[] = [];

  for (let i = 0; i < arrays.length; i++) {
    result = result.concat(arrays[i]);
  }

  return result;
}


interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

function getPopularCourses(courses: Course[], minStudents: number): Course[] {
  let popularCourses: Course[] = [];

  for (let i = 0; i < courses.length; i++) {
    let currentCourse = courses[i];
    if (currentCourse.isPublished === true && currentCourse.students >= minStudents) {
      popularCourses.push(currentCourse);
    }
  }

  return popularCourses;
}



function pluckValues<T, K extends keyof T>(items: T[], key: K): T[K][] {
  let values: T[K][] = [];

  for (let i = 0; i < items.length; i++) {
    values.push(items[i][key]);
  }

  return values;
}



class Employee {
    protected name: string;
    private baseSalary: number;

    constructor(name: string, basSalary: number) {
        this.name = name;
        this.baseSalary = basSalary;
    }

   public getDetails(): string {
    return `Employee : ${this.name} , Base Salary: ${this.baseSalary}`
   }

}

class Manager extends Employee {
  private department: string;

  constructor(name: string, baseSalary: number, department: string) {
    super(name, baseSalary);
    this.department = department;
  }

  public getRoleInfo(): string {
    return `Manager of ${this.department}: ${this.name}`;
  }
}



function validateAgeAsync(age: number): Promise<string> {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      setTimeout(() => {
        resolve("Access Granted");
      }, 1000);
    } else {
      reject(new Error("Access Denied: Must be 18 or older"));
    }
  });
}