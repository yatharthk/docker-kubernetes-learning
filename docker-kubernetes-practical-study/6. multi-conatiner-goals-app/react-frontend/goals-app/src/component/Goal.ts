export class Goal {

  id: string;
  name: String;
  striked:boolean;


  constructor(id:string, name:String) {
    this.id = id;
    this.name = name;
    this.striked=false;
  }
}
