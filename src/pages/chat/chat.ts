import './chat.css';
import { observable } from 'aurelia-framework';

interface Message {
  id: number;
  text: string;
  isMine: boolean;
  timestamp: Date;
  timeString?: string;
}

interface MessageGroup {
  dateLabel: string;
  messages: Message[];
}

interface Contact {
  id: number;
  name: string;
  username: string;
  lastMessage: string;
}

export class Chat {
  currentUser = {
    name: 'Deibys Chávez',
    username: '@deibits',
  };

  selectedContact = {
    name: 'Andres Torrealba',
    username: '@andtor',
    status: 'En linea',
  };

  contacts: Contact[] = [
    {
      id: 1,
      name: 'Andres Torrealba',
      username: '@andtor',
      lastMessage:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis fringilla...',
    },
    {
      id: 2,
      name: 'Familia Torres',
      username: '',
      lastMessage:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis fringilla...',
    },
    {
      id: 3,
      name: 'Andres Torrealba',
      username: '@andtor',
      lastMessage:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis fringilla...',
    },
    {
      id: 4,
      name: 'Familia Torres',
      username: '',
      lastMessage:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis fringilla...',
    },
    {
      id: 5,
      name: 'Andres Torrealba',
      username: '@andtor',
      lastMessage:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis fringilla...',
    },
    {
      id: 6,
      name: 'Familia Torres',
      username: '',
      lastMessage:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis fringilla...',
    },
    {
      id: 7,
      name: 'Andres Torrealba',
      username: '@andtor',
      lastMessage:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis fringilla...',
    },
    {
      id: 8,
      name: 'Familia Torres',
      username: '',
      lastMessage:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis fringilla...',
    },
    {
      id: 9,
      name: 'Andres Torrealba',
      username: '@andtor',
      lastMessage:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce quis fringilla...',
    },
  ];

  messages: Message[] = [];
  groupedMessages: MessageGroup[] = [];

  constructor() {
    // Generate dates: 3 days ago, yesterday, and today
    const now = new Date();
    const threeDaysAgo = new Date(now);
    threeDaysAgo.setDate(now.getDate() - 3);

    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);

    this.messages = [
      {
        id: 1,
        text: 'Mauris venenatis efficitur consectetur. Donec bibendum eros at nibh hendrerit, dignissim varius odio tristique. Aenean sed enim ante. Vivamus ut pulvinar quam. Sed nec id metus. In pellentesque rutrum arcu a efficitur.',
        isMine: true,
        timestamp: new Date(threeDaysAgo.setHours(10, 30, 0, 0)),
      },
      {
        id: 2,
        text: 'Vivamus pulvinar facilisis nisi. Nullam id tristique quam. Aenean a lacus ac quam mollis iaculis at hendrerit diam. Integer placerat ultricies maximus.',
        isMine: false,
        timestamp: new Date(threeDaysAgo.setHours(11, 15, 0, 0)),
      },
      {
        id: 3,
        text: 'Mauris ex nunc, interdum a sagittis quis?',
        isMine: true,
        timestamp: new Date(yesterday.setHours(14, 20, 0, 0)),
      },
      {
        id: 4,
        text: 'aliquet at ligula!!!',
        isMine: false,
        timestamp: new Date(yesterday.setHours(14, 25, 0, 0)),
      },
      {
        id: 5,
        text: 'Etiam vel purus eu mi faucibus malesuada. Fusce eget mauris justo. Donec solicitudin ligula quis ornare pharetra.',
        isMine: true,
        timestamp: new Date(now.setHours(9, 5, 0, 0)),
      },
    ];
  }

  attached() {
    this.groupMessages();
    this.scrollToBottom();
  }

  groupMessages() {
    const groups: { [key: string]: MessageGroup } = {};
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);

    const isSameDay = (d1: Date, d2: Date) => {
      return d1.getFullYear() === d2.getFullYear() &&
        d1.getMonth() === d2.getMonth() &&
        d1.getDate() === d2.getDate();
    };

    const formatDateStr = (date: Date) => {
      const day = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    };

    const formatTimeStr = (date: Date) => {
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      return `${hours}:${minutes}`;
    };

    this.messages.forEach((msg) => {
      msg.timeString = formatTimeStr(msg.timestamp);
      let label = '';
      if (isSameDay(msg.timestamp, today)) {
        label = 'Hoy';
      } else if (isSameDay(msg.timestamp, yesterday)) {
        label = 'Ayer';
      } else {
        label = formatDateStr(msg.timestamp);
      }

      if (!groups[label]) {
        groups[label] = { dateLabel: label, messages: [] };
      }
      groups[label].messages.push(msg);
    });

    this.groupedMessages = Object.values(groups);
  }

  @observable newMessageText = '';

  sendMessage() {
    if (!this.newMessageText || this.newMessageText.trim() === '') return;

    this.messages.push({
      id: Date.now(),
      text: this.newMessageText.trim(),
      isMine: true,
      timestamp: new Date()
    });

    this.newMessageText = '';
    this.groupMessages();
    this.scrollToBottom();
  }

  scrollToBottom() {
    setTimeout(() => {
      const container = document.querySelector('.chat-messages');
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    }, 10);
  }

  handleKeypress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.sendMessage();
      return false; // prevent default behavior
    }
    return true;
  }
}
