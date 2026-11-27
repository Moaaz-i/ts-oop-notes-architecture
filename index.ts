// ==========================================
// 1. Base Class – User
// ==========================================
export class User {
  public readonly Id: number;
  public name: string;
  protected email: string;
  private Password: string;
  protected Phone: string;
  private _age!: number;

  // 5. Aggregation – User and NoteBook (A user can own multiple notebooks)
  private notebooks: NoteBook[] = [];

  constructor(
    Id: number,
    name: string,
    email: string,
    Password: string,
    Phone: string,
    age: number
  ) {
    this.Id = Id;
    this.name = name;
    this.email = email;
    this.Password = Password;
    this.Phone = Phone;
    this.age = age;
  }

  public get age(): number {
    return this._age;
  }

  public set age(value: number) {
    if (value < 18 || value > 60) {
      throw new Error("Age must be between 18 and 60.");
    }
    this._age = value;
  }

  public displayInfo(): void {
    console.log(
      `User [Id: ${this.Id}, Name: ${this.name}, Email: ${this.email}, Phone: ${this.Phone}, Age: ${this.age}]`
    );
  }

  // Aggregation methods: NoteBooks are created externally and can exist independently
  public addNoteBook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }

  public removeNoteBook(notebook: NoteBook): void {
    this.notebooks = this.notebooks.filter((nb) => nb !== notebook);
  }

  public getNoteBooks(): NoteBook[] {
    return [...this.notebooks];
  }
}

// ==========================================
// 2. Inheritance – Admin User
// ==========================================
export class Admin extends User {
  constructor(
    Id: number,
    name: string,
    email: string,
    Password: string,
    Phone: string,
    age: number
  ) {
    super(Id, name, email, Password, Phone, age);
  }

  public manageNotes(
    notebook: NoteBook,
    action: "add" | "remove",
    payload: { id: number; tittle?: string; content?: string; author?: User }
  ): void {
    if (action === "add") {
      if (!payload.tittle || !payload.content || !payload.author) {
        throw new Error("Title, content, and author are required to add a note.");
      }
      notebook.addNote(payload.id, payload.tittle, payload.content, payload.author);
    } else {
      notebook.removeNote(payload.id);
    }
  }
}

// ==========================================
// 3. Class – Note & 6. Association – Note and User
// ==========================================
export class Note {
  public readonly Id: number;
  public tittle: string;
  public content: string;
  public readonly userId: number;
  // 6. Association: Each Note must have an author (the user who created it)
  public readonly author: User;

  constructor(Id: number, tittle: string, content: string, author: User) {
    this.Id = Id;
    this.tittle = tittle;
    this.content = content;
    this.author = author;
    this.userId = author.Id;
  }

  public preview(): string {
    const maxLength = 30;
    return this.content.length > maxLength
      ? this.content.slice(0, maxLength) + "..."
      : this.content;
  }
}

// ==========================================
// 4. Composition – NoteBook and Notes
// ==========================================
export class NoteBook {
  private notes: Note[] = [];

  // Composition: NoteBook creates and owns the lifecycle of its Note objects
  public addNote(id: number, tittle: string, content: string, author: User): Note {
    const note = new Note(id, tittle, content, author);
    this.notes.push(note);
    return note;
  }

  public removeNote(noteId: number): void {
    this.notes = this.notes.filter((note) => note.Id !== noteId);
  }

  public getNotes(): Note[] {
    return [...this.notes];
  }
}

// ==========================================
// 7. Generics – Data Storage
// ==========================================
export class Storage<T> {
  private items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
  }

  public removeItem(item: T): void {
    this.items = this.items.filter((i) => i !== item);
  }

  public getAllItems(): T[] {
    return [...this.items];
  }
}
