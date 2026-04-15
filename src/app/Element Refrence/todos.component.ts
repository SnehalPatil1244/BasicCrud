import { Component, OnInit } from '@angular/core';
import { Ianimal, IBikes, IBook, Icar, ICities, IColors, ICountry, ICourses, IDepartments, IDevices, IEmployee, Ifruits, ILanguages, IMovies, Isongs, ISports, Istudent, ISubject, ITeachers, Itodo } from '../models/todos';

@Component({
  selector: 'app-todos',
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.scss']
})
export class TodosComponent implements OnInit {
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  todoArr: Array<Itodo> = [
    {
      todoItem: 'Angular',
      todoId: '123'
    },
    {
      todoItem: 'JavaScript',
      todoId: '124'
    },
    {
      todoItem: 'TypeScript',
      todoId: '125'
    }
  ]

  ontodoadd(ele: HTMLInputElement) {
    let val = ele.value
    let newtodo: Itodo = {
      todoItem: val,
      todoId: Date.now().toString()

    }
    ele.value = ''

    this.todoArr.push(newtodo)
  }

  trackbyfun(index: number, item: Itodo) {
    return item.todoId
  }


  // 2
  studentArr: Array<Istudent> = [
    {
      name: 'Snehal',
      stdId: '3',

    },

    {
      name: 'Bhuvneshwari',
      stdId: '4',

    },
    {
      name: 'Amruta',
      stdId: '5',

    }
  ]

  onstudent(ele: HTMLInputElement) {
    let val = ele.value
    let newstudent: Istudent = {
      name: val,
      stdId: Date.now().toString(),

    }

    ele.value = ''
    this.studentArr.push(newstudent)
  }

  trackbyfun1(index: number, std: Istudent) {
    return std.stdId
  }


  // 3

  AnimalArr: Array<Ianimal> = [

    {
      Animalid: '5',
      name: 'Dog'
    },

    {
      Animalid: '6',
      name: 'Cat'
    },

    {
      Animalid: '7',
      name: 'Mouse'
    }
  ]

  onanimal(ele: HTMLInputElement) {
    let val = ele.value
    let newanimal: Ianimal = {
      Animalid: Date.now().toString(),
      name: val
    }

    ele.value = ''
    this.AnimalArr.push(newanimal)
  }

  trackbyfun2(index: number, std: Istudent) {
    return std.stdId
  }


  //4
  FruitsArr: Array<Ifruits> = [
    {
      Fruitsid: '7',
      name: 'Apple'
    },

    {
      Fruitsid: '8',
      name: 'Mango'
    }

  ]

  onfruit(ele: HTMLInputElement) {
    let val = ele.value
    let newfruit: Ifruits = {
      Fruitsid: Date.now().toString(),
      name: val
    }

    ele.value = ''
    this.FruitsArr.push(newfruit)
  }

  trackbyfun3(index: number, fruit: Ifruits) {
    return fruit.Fruitsid
  }

  //5


  EmployeeArr: Array<IEmployee> = [
    {
      empid: '9',
      empname: 'Manager'
    },

    {
      empid: '10',
      empname: 'Developer'
    },
    {
      empid: '11',
      empname: 'CEO'
    }
  ]
  onemployee(ele: HTMLInputElement) {
    let val = ele.value
    let newemployee: IEmployee = {
      empid: Date.now().toString(),
      empname: val
    }

    ele.value = ''
    this.EmployeeArr.push(newemployee)
  }

  trackbyfun4(index: Number, employee: IEmployee) {
    return employee.empid

  }


  //6

  CitiesArr: Array<ICities> = [
    {
      Cid: '11',
      Cname: 'Mumbai'
    },
    {
      Cid: '12',
      Cname: 'Pune'
    }

  ]

  Oncity(ele: HTMLInputElement) {
    let val = ele.value
    let newcity: ICities = {
      Cid: Date.now().toString(),
      Cname: val
    }
    ele.value = ''
    this.CitiesArr.push(newcity)
  }

  trackbyfun5(index: number, city: ICities) {
    return city.Cid
  }

  CountryArr: Array<ICountry> = [
    {
      counid: '13',
      countname: 'India'
    },
    {
      counid: '14',
      countname: 'Austrolia'
    },
    {
      counid: '15',
      countname: 'canada'
    }

  ]

  oncountry(ele: HTMLInputElement) {
    let val = ele.value
    let newcountry: ICountry = {
      counid: Date.now().toString(),
      countname: val
    }
    ele.value = ''
    this.CountryArr.push(newcountry)
  }

  trackbyfun6(index: number, country: ICountry) {
    return country.counid
  }


  CarArr: Array<Icar> = [
    {
      carid: '15',
      carname: 'BMW'
    },
    {
      carid: '16',
      carname: 'Audi'
    }
  ]

  oncar(ele: HTMLInputElement) {
    let val = ele.value
    let newcar: Icar = {

      carid: Date.now().toString(),
      carname: val
    }
    ele.value = ''
    this.CarArr.push(newcar)
  }
  trackbyfun7(index: number, car: Icar) {
    return car.carid
  }


  BikeArr: Array<IBikes> = [
    {
      bikeid: '17',
      bikename: 'KTM'
    },
    {
      bikeid: '18',
      bikename: 'Royal Enfield'
    }
  ]

  onbike(ele: HTMLInputElement) {
    let val = ele.value
    let newbike: IBikes = {
      bikeid: Date.now().toString(),
      bikename: val
    }
    ele.value = ''
    this.BikeArr.push(newbike)
  }
  trackbyfun8(index: number, bike: IBikes) {
    return bike.bikeid
  }

  MovieArr: Array<IMovies> = [
    {
      movid: '19',
      movname: 'Inception'
    },
    {
      movid: '20',
      movname: 'Avatar'
    },
    {
      movid: '21',
      movname: 'Dhurandhar'
    }
  ]

  onmovie(ele: HTMLInputElement) {
    let val = ele.value
    let newmovie: IMovies = {
      movid: Date.now().toString(),
      movname: val
    }
    ele.value = ''
    this.MovieArr.push(newmovie)

  }
  trackbyfun9(index: number, movie: IMovies) {
    return movie.movid
  }

  SongsArr: Array<Isongs> = [
    {
      sid: '21',
      songname: 'Shape of You'
    },
    {
      sid: '22',
      songname: 'Believer'
    }
  ]

  onsongs(ele: HTMLInputElement) {
    let val = ele.value
    let newsong: Isongs = {
      sid: Date.now().toString(),
      songname: val
    }
    ele.value = ''
    this.SongsArr.push(newsong)
  }

  trackbyfun10(index: number, song: Isongs) {
    return song.sid
  }

  BookArr: Array<IBook> = [
    {
      bookid: '23',
      bookname: 'Rich Dad Poor Dad'
    },
    {
      bookid: '24',
      bookname: 'Atomic Habits'
    }
  ]

  onbook(ele: HTMLInputElement) {
    let val = ele.value
    let newbook: IBook = {
      bookid: Date.now().toString(),
      bookname: val
    }
    ele.value = ''
    this.BookArr.push(newbook)
  }
  trackbyfun11(index: number, book: IBook) {
    return book.bookid
  }


  SubjectArr: Array<ISubject> = [

    {
      subId: '25',
      subname: 'Math'
    },
    {
      subId: '26',
      subname: 'Science'
    },
    {
      subId: '27',
      subname: 'English'
    }

  ]

  onsubject(ele: HTMLInputElement) {
    let val = ele.value
    let newsubject: ISubject = {
      subId: Date.now().toString(),
      subname: val
    }
    ele.value = ''
    this.SubjectArr.push(newsubject)

  }
  trackbyfun13(index: number, subject: ISubject) {
    return subject.subId
  }


  TeacherArr: Array<ITeachers> = [
    {
      Teachid: '27',
      Teachname: 'Mr. Sharma'
    },
    {
      Teachid: '28',
      Teachname: 'Ms. Patil'
    },
    {
      Teachid: '29',
      Teachname: 'Ms. Pawar'
    }
  ]

  onteacher(ele: HTMLInputElement) {
    let val = ele.value
    let newtaecher: ITeachers = {
      Teachid: Date.now().toString(),
      Teachname: val
    }
    ele.value = ''
    this.TeacherArr.push(newtaecher)
  }

  trackbyfun14(index: number, techaer: ITeachers) {
    return techaer.Teachid
  }



  CoursesArr: Array<ICourses> = [
    {
      Corid: '29',
      Corname: 'Angular'
    },
    {
      Corid: '30',
      Corname: 'React'
    },
    {
      Corid: '31',
      Corname: 'Html'
    }
  ]

  oncourse(ele: HTMLInputElement) {
    let val = ele.value
    let newcourse: ICourses = {
      Corid: Date.now().toString(),
      Corname: val
    }
    ele.value = ''
    this.CoursesArr.push(newcourse)
  }

  trachbyfun15(index: number, course: ICourses) {
    return course.Corid
  }



  DeparntmentArr: Array<IDepartments> = [
    {
      Deid: '31',
      Depname: 'HR'
    },
    {
      Deid: '32',
      Depname: 'IT'
    }
  ]

  ondepartment(ele: HTMLInputElement) {
    let val = ele.value
    let newdep: IDepartments = {
      Deid: Date.now().toString(),
      Depname: val
    }
    ele.value = ''
    this.DeparntmentArr.push(newdep)
  }

  trackbyfun16(index: number, department: IDepartments) {
    return department.Deid
  }


  LanguagesArr: Array<ILanguages> = [
    {
      langid: '33',
      langname: 'English'
    },
    {
      langid: '34',
      langname: 'Hindi'
    },
    {
      langid: '35',
      langname: 'Hindi'
    }
  ]
  onlang(ele: HTMLInputElement) {
    let val = ele.value
    let newlang: ILanguages = {
      langid: Date.now().toString(),
      langname: val
    }
    ele.value = ''
    this.LanguagesArr.push(newlang)
  }

  trachbyfun17(index: Number, language: ILanguages) {
    return language.langid
  }

  ColorArr: Array<IColors> = [
    {
      colorid: '35',
      colorname: 'Red'
    },
    {
      colorid: '36',
      colorname: 'Blue'
    },
    {
      colorid: '37',
      colorname: 'Pink'
    },
    {
      colorid: '38',
      colorname: 'Green'
    }
  ]

  oncolor(ele: HTMLInputElement) {
    let val = ele.value
    let newcolor: IColors = {
      colorid: Date.now().toString(),
      colorname: val
    }
    ele.value = ''
    this.ColorArr.push(newcolor)

  }

  trackbyfun18(index: number, color: IColors) {
    return color.colorid
  }


  SportsArr: Array<ISports> = [
    {
      sportid: '37',
      sportname: 'Cricket'
    },
    {
      sportid: '38',
      sportname: 'Football'
    },
    {
      sportid: '39',
      sportname: 'Chess'
    }
  ]

  onsport(ele: HTMLInputElement) {
    let val = ele.value
    let newsport: ISports = {
      sportid: Date.now().toString(),
      sportname: val

    }
    ele.value = ''
    this.SportsArr.push(newsport)
  }
  trackbyfun19(index: number, sport: ISports) {
    return sport.sportid
  }

  DeviceArr: Array<IDevices> = [
    {
      Devid: '41',
      Devname: 'Mobile'
    },
    {
      Devid: '42',
      Devname: 'Laptop'
    }
  ]

  ondevice(ele : HTMLInputElement){
    let val = ele.value
    let newdevice : IDevices = {
      Devid: Date.now().toString(),
      Devname: val
    }
    ele.value = ''
    this.DeviceArr.push(newdevice)
  }
  trackbyfun20(index : number , device : IDevices){
    return device.Devid
  }

}













