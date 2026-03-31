"use strict";
/* q-1
class User {

  private id: number;
  private name: string;
  private email: string;
  private password: string;
  private phone: string;
  private age: number;

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.setAge(age);
  }


  public getAge(): number {
    return this.age;
  }

  public setAge(age: number): void {
    if (age >= 18 && age <= 60) {
      this.age = age;
    } else {
      throw new Error("not age");
    }
  }


  public getId(): number {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getEmail(): string {
    return this.email;
  }

  public getPhone(): string {
    return this.phone;
  }

  public displayInfo(): void {
    console.log("User Information:");
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Age: ${this.age}`);
  }
}

const user1 = new User(
  1,
  "Fady",
  "fady@gmail.com",
  "123456",
  "01000000000",
  25
);
console.log(user1);
--------------------------------------------------------------------------*/
/* q-2


class User {
  protected id: number;
  protected name: string;
  protected email: string;
  protected password: string;
  protected phone: string;
  protected age: number;

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.setAge(age);
  }

  public setAge(age: number): void {
    if (age >= 18 && age <= 60) {
      this.age = age;
    } else {
      throw new Error("Age must be between 18 and 60");
    }
  }

  public public (): void {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Age: ${this.age}`);
  }
}


class Admin extends User {
  private notes: string[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
  }
  public manageNotes(action: "add" | "delete" | "view", note?: string): void {
    if (action === "add" && note) {
      this.notes.push(note);
      console.log("Note added.");
    }
    else if (action === "delete" && note) {
      this.notes = this.notes.filter(n => n !== note);
      console.log("Note deleted.");
    }
    else if (action === "view") {
      console.log("All Notes:", this.notes);
    }
    else {
      console.log("Invalid action.");
    }
  }
}


const admin1 = new Admin(
  1,
  "Fady",
  "admin@gmail.com",
  "123456",
  "01000000000",
  30
);

console.log(admin1);

admin1.manageNotes("add", "First Note");
admin1.manageNotes("add", "Second Note");
admin1.manageNotes("view");
admin1.manageNotes("delete", "First Note");
admin1.manageNotes("view");
 --------------------------------------------------------------------*/
Object.defineProperty(exports, "__esModule", { value: true });
/* q-3

type UserRef = number;

class Note {
 private id: number;
 private title: string;
 private content: string;
 private userId: UserRef;

 constructor(id: number, title: string, content: string, userId: UserRef) {
   this.id = id;
   this.title = title;
   this.content = content;
   this.userId = userId;
 }

 public preview(): string {
   const maxLength = 20;
   if (this.content.length <= maxLength) {
     return this.content;
   }
   return this.content.substring(0, maxLength) + "...";
 }


 public getId(): number {
   return this.id;
 }

 public getTitle(): string {
   return this.title;
 }

 public getUserId(): number {
   return this.userId;
 }
}

const note1 = new Note(
 1,
 "My First Note",
 "This is a long content for the note to demonstrate preview functionality.",
 1
);

console.log(note1.preview());
-------------------------------------------------------------*/
/* q-4
class Note {
  constructor(
    private id: number,
    private title: string,
    private content: string,
    private userId: number
  ) {}

  public preview(): string {
    return this.content.length > 20
      ? this.content.substring(0, 20) + "..."
      : this.content;
  }

  public getId(): number {
    return this.id;
  }
}

class NoteBook {
  private notes: Note[] = [];
  public addNote(
    id: number,
    title: string,
    content: string,
    userId: number
  ): void {
    const newNote = new Note(id, title, content, userId);
    this.notes.push(newNote);
    console.log("Note added.");
  }

  public removeNote(noteId: number): void {
    const initialLength = this.notes.length;
    this.notes = this.notes.filter(note => note.getId() !== noteId);

    if (this.notes.length < initialLength) {
      console.log("Note removed.");
    } else {
      console.log("Note not found.");
    }
  }
  public listNotes(): void {
    console.log("All Notes:");
    this.notes.forEach(note => {
      console.log(`- Note ID: ${note.getId()}`);
      console.log(`  Preview: ${note.preview()}`);
    });
  }
}


const myNotebook = new NoteBook();

myNotebook.addNote(1, "Title 1", "This is the first note content", 1);
myNotebook.addNote(2, "Title 2", "This is the second note with longer content", 1);

myNotebook.listNotes(2);

myNotebook.removeNote(1);

myNotebook.listNotes(2);
-----------------------------------------------------------------------*/
/* q-5

class Note {
  constructor(
    private id: number,
    private title: string,
    private content: string,
    private userId: number
  ) {}

  public preview(): string {
    return this.content.length > 20
      ? this.content.substring(0, 20) + "..."
      : this.content;
  }

  public getId(): number {
    return this.id;
  }
}

class NoteBook {
  private notes: Note[] = [];

  constructor(private id: number, private name: string) {}

  public addNote(id: number, title: string, content: string, userId: number) {
    this.notes.push(new Note(id, title, content, userId));
  }

  public getId(): number {
    return this.id;
  }
}


class User {
  private notebooks: NoteBook[] = [];

  constructor(
    private id: number,
    private name: string,
    private email: string
  ) {}


  public addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }


  public removeNotebook(notebookId: number): void {
    this.notebooks = this.notebooks.filter(nb => nb.getId() !== notebookId);
  }

  public listNotebooks(): void {
    console.log(`User ${this.name} Notebooks:`);
    this.notebooks.forEach(nb => {
      console.log(`- Notebook ID: ${nb.getId()}`);
    });
  }
}

const user1 = new User(1, "Fady", "fady@mail.com");

const notebook1 = new NoteBook(101, "Work Notes");
const notebook2 = new NoteBook(102, "Personal Notes");


user1.addNotebook(notebook1);
user1.addNotebook(notebook2);

user1.listNotebooks();

user1.removeNotebook(101);

user1.listNotebooks();
-------------------------------------------------------------*/
/* q-6

class User {
    constructor(
        public id: number,
        public name: string
    ) {}
}

class Note {
    public id: number;
    public content: string;
    public author: User;

    constructor(id: number, content: string, author: User) {
        this.id = id;
        this.content = content;
        this.author = author;
    }

    getAuthorName(): string {
        return this.author.name;
    }
}
console.log(Note);
-------------------------------------------------------------*/
/* q-7
class Storage<T> {
    private items: T[] = [];

 
    addItem(item: T): void {
        this.items.push(item);
    }

    removeItem(item: T): void {
        this.items = this.items.filter(i => i !== item);
    }

    getAllItems(): T[] {
        return this.items;
    }
}
    -----------------------------------------------------------------------*/
/* part-2 */
+--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | User |
    +--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | -id;
number |
    | -name;
string |
    +--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | +constructor() |
    +--;
--;
--;
--;
--;
--;
--;
--;
-- - +;
    | (Association)
    |
        +--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | Note |
    +--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | -id;
number |
    | -content;
string |
    | -author;
User |
    +--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | +constructor() |
    | +getAuthorName() |
    +--;
--;
--;
--;
--;
--;
--;
--;
-- - + +--;
--;
--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | NoteBook |
    +--;
--;
--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | -notes;
Note[] |
    +--;
--;
--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | +addNote(note) |
    | +removeNote(note) |
    | +getAllNotes() |
    +--;
--;
--;
--;
--;
--;
--;
--;
--;
--;
-- - +;
    | (Composition)
    |
        Note
            + --;
--;
--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | User |
    +--;
--;
--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | -notebooks;
NoteBook[] |
    +--;
--;
--;
--;
--;
--;
--;
--;
--;
--;
-- - +;
    | (Aggregation)
    |
        NoteBook
            + --;
--;
--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | (Storage) |
    +--;
--;
--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | -items;
T[] |
    +--;
--;
--;
--;
--;
--;
--;
--;
--;
--;
-- - +
    | +addItem(item, T) |
    | +removeItem(item, T) |
    | +getAllItems();
T[] |
    +--;
--;
--;
--;
--;
--;
--;
--;
--;
--;
-- - +;
