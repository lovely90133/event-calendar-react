import {
  GET_CURRENT_DATE,
  SET_DAYS,
  PREV_MONTH,
  NEXT_MONTH,
  TOGGLE_DETAIL_SB,
  TOGGLE_EVENTS_SB,
  TOGGLE_NEW_EVENT_SB,
  SET_DAY_DETAIL,
  DELETE_EVENT,
  SET_EVENTS,
  ADD_EVENT_DATE,
  SET_EVENT_FILTER,
} from "../actions/actionTypes";

export const EVENT_TYPES = {
  work: '工作',
  life: '生活',
  study: '学习'
};

const initialState = {
  currentDayOfMonth: null,
  currentMonth: null,
  currentYear: null,
  days: [],
  dayDetail: {
    today: null,
    events: []
  },
  detailSidebarToggled: false,
  eventsSidebarToggled: false,
  newEventSidebarToggled: false,
  editEventSidebarToggled: false,
  eventDate: '',
  eventFilter: 'all',
};

export default (state = initialState, action) => {
  switch (action.type) {
    case GET_CURRENT_DATE:

      return {
        ...state,
        currentDayOfMonth: action.payload.date,
          currentMonth: action.payload.month,
          currentYear: action.payload.year
      };
    case SET_DAYS:
      return {
        ...state,
        days: action.payload
      };
    case PREV_MONTH:
      return {
        ...state,
        currentMonth: action.payload.month,
          currentYear: action.payload.year
      };
    case NEXT_MONTH:
      return {
        ...state,
        currentMonth: action.payload.month,
          currentYear: action.payload.year
      };
    case TOGGLE_DETAIL_SB:
      return {
        ...state,
        detailSidebarToggled: action.payload
      };
    case TOGGLE_EVENTS_SB:
      return {
        ...state,
        eventsSidebarToggled: action.payload
      };
    case TOGGLE_NEW_EVENT_SB:
      return {
        ...state,
        newEventSidebarToggled: action.payload
      };
    case SET_DAY_DETAIL:
      return {
        ...state,
        dayDetail: action.payload
      };

    case DELETE_EVENT:
      return {
        ...state,
        events: state.events.filter(e => e.id !== action.payload)
      };
    case SET_EVENTS:
      return {
        ...state,
        events: action.payload
      };
    case ADD_EVENT_DATE:
      return {
        ...state,
        eventDate: action.payload
      };
    case SET_EVENT_FILTER:
      return {
        ...state,
        eventFilter: action.payload
      };
    default:
      return state;
  }
};