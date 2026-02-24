import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'custompipe',
})
export class CustompipePipe implements PipeTransform {

  transform(name: string, gender: string, date: Date): any {
    if(gender==="male" && date.getFullYear()<2001)
    {
      return "Mr. "+name +"you are eligible to get a driving license";
    }
    else if(gender==="female" && date.getFullYear()<2001)
    {
      return "Ms. "+name +"you are eligible to get a driving license";
    }
    else{
      return name +"you are not eligible to get a driving license";
    }
  }

}
