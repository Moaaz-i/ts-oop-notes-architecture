# Part B – UML Class Diagram

```mermaid
classDiagram
    class User {
        +Id : number
        +name : string
        #email : string
        -Password : string
        #Phone : string
        -_age : number
        -notebooks : NoteBook[]
        +age() number
        +displayInfo() void
        +addNoteBook(notebook : NoteBook) void
        +removeNoteBook(notebook : NoteBook) void
        +getNoteBooks() NoteBook[]
    }

    class Admin {
        +manageNotes(notebook : NoteBook, action : "add" | "remove", payload : object) void
    }

    class NoteBook {
        -notes : Note[]
        +addNote(id : number, tittle : string, content : string, author : User) Note
        +removeNote(noteId : number) void
        +getNotes() Note[]
    }

    class Note {
        +Id : number
        +tittle : string
        +content : string
        +userId : number
        +author : User
        +preview() string
    }

    class Storage~T~ {
        -items : T[]
        +addItem(item : T) void
        +removeItem(item : T) void
        +getAllItems() T[]
    }

    %% Relationships
    User <|-- Admin : Inheritance
    NoteBook "1" *-- "0..*" Note : Composition
    User "1" o-- "0..*" NoteBook : Aggregation
    Note "0..*" --> "1" User : Association (author)
```

## Relationship Identification

1. **Inheritance (`User <|-- Admin`)**: `Admin` extends `User`, inheriting its properties (`Id`, `name`, `email`, `Phone`, `age`) and methods (`displayInfo()`, notebook management) while adding `manageNotes()`.
2. **Composition (`NoteBook *-- Note`)**: `NoteBook` owns the lifecycle of `Note` objects—notes are instantiated inside `NoteBook.addNote()` and removed via `NoteBook.removeNote()`.
3. **Aggregation (`User o-- NoteBook`)**: A `User` can own multiple `NoteBook` instances, which are created externally and passed into `User.addNoteBook()`, so they can exist independently of `User`.
4. **Association (`Note --> User`)**: Each `Note` is associated with an `author` (`User`) who created it (referenced via `author` and `userId`).
