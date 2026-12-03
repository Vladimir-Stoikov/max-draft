import {
  ChannelIcon,
  PrivateChannelIcon,
  DirectMessageIcon,
  MembersIcon,
  SearchIcon,
  NotificationsIcon,
  SendIcon,
  ThreadIcon,
  MentionIcon,
  AttachmentIcon,
  EmojiIcon,
  PinIcon,
  LinkIcon,
  BoardIcon,
  TaskIcon,
  AssigneeIcon,
  CalendarIcon,
  LabelIcon,
  FilterIcon,
  DragHandleIcon,
  AddIcon,
  EditIcon,
  DeleteIcon,
  MoreIcon,
  CloseIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  StarIcon,
} from './components/icons';
import { Button } from './components/Button/Button';
import { randomIcon } from './components/Button/test-icons';
import { IconButton } from './components/IconButton/IconButton';

function App() {
  return (
    <>
      <section className='iconGroup'>
        <Button>primary m</Button>
        <Button leftIcon={randomIcon()}>primary m</Button>
        <IconButton icon={randomIcon()} />

        <Button variant='secondary' size='l'>
          secondary l
        </Button>
        <Button variant='secondary' size='l' rightIcon={randomIcon()}>
          secondary l
        </Button>
        <IconButton variant='secondary' size='l' icon={randomIcon()} />

        <Button variant='ghost' size='s'>
          ghost s
        </Button>
        <Button variant='ghost' size='s' leftIcon={randomIcon()} rightIcon={randomIcon()}>
          ghost s
        </Button>
        <IconButton variant='ghost' size='s' icon={randomIcon()} />
      </section>
      <section className='iconGroup'>
        <IconButton icon={ChannelIcon} aria-label='ChannelIcon' />
        <IconButton icon={PrivateChannelIcon} aria-label='PrivateChannelIcon' />
        <IconButton icon={DirectMessageIcon} aria-label='DirectMessageIcon' />
        <IconButton icon={MembersIcon} aria-label='MembersIcon' />
        <IconButton icon={SearchIcon} aria-label='SearchIcon' />
        <IconButton icon={NotificationsIcon} aria-label='NotificationsIcon' />
        <IconButton icon={SendIcon} aria-label='SendIcon' />
        <IconButton icon={ThreadIcon} aria-label='ThreadIcon' />
        <IconButton icon={MentionIcon} aria-label='MentionIcon' />
        <IconButton icon={AttachmentIcon} aria-label='AttachmentIcon' />
        <IconButton icon={EmojiIcon} aria-label='EmojiIcon' />
        <IconButton icon={PinIcon} aria-label='PinIcon' />
        <IconButton icon={LinkIcon} aria-label='LinkIcon' />
        <IconButton icon={BoardIcon} aria-label='BoardIcon' />
        <IconButton icon={TaskIcon} aria-label='TaskIcon' />
        <IconButton icon={AssigneeIcon} aria-label='AssigneeIcon' />
        <IconButton icon={CalendarIcon} aria-label='CalendarIcon' />
        <IconButton icon={LabelIcon} aria-label='LabelIcon' />
        <IconButton icon={FilterIcon} aria-label='FilterIcon' />
        <IconButton icon={DragHandleIcon} aria-label='DragHandleIcon' />
        <IconButton icon={AddIcon} aria-label='AddIcon' />
        <IconButton icon={EditIcon} aria-label='EditIcon' />
        <IconButton icon={DeleteIcon} aria-label='DeleteIcon' />
        <IconButton icon={MoreIcon} aria-label='MoreIcon' />
        <IconButton icon={CloseIcon} aria-label='CloseIcon' />
        <IconButton icon={CheckIcon} aria-label='CheckIcon' />
        <IconButton icon={ChevronDownIcon} aria-label='ChevronDownIcon' />
        <IconButton icon={ChevronRightIcon} aria-label='ChevronRightIcon' />
        <IconButton icon={StarIcon} aria-label='StarIcon' />
      </section>
      <label>
        <input
          type='checkbox'
          onChange={event => {
            document.documentElement.classList.toggle('dark', event.target.checked);
          }}
        />
        Dark mode
      </label>
    </>
  );
}

export default App;
