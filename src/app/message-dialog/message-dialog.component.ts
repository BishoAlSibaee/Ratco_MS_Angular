import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-message-dialog',
  templateUrl: './message-dialog.component.html',
  styleUrls: ['./message-dialog.component.css']
})
export class MessageDialogComponent {

  Title = ""
  Message = ""

  constructor(
    @Inject(MAT_DIALOG_DATA) public data:any
  ) {
    this.Title = data.Title
    this.Message = data.Message
  }

}
