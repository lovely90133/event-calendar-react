import React from "react";
import { useSelector, useDispatch } from 'react-redux';
import { setEventFilterObj } from "../actions/actionCreatorsObj";

const EventFilter = () => {
  const calendarContext = useSelector(state => state.calendarState);
  const dispatch = useDispatch();

  const { eventFilter } = calendarContext;

  const handleFilterChange = (filter) => {
    dispatch(setEventFilterObj(filter));
    localStorage.setItem('eventFilter', filter);
  };

  return (
    <div className="event-filter">
      <span className="filter-label">筛选类型:</span>
      <button
        className={`filter-btn ${eventFilter === 'all' ? 'active' : ''}`}
        onClick={() => handleFilterChange('all')}
      >
        全部
      </button>
      <button
        className={`filter-btn ${eventFilter === 'work' ? 'active' : ''}`}
        onClick={() => handleFilterChange('work')}
      >
        工作
      </button>
      <button
        className={`filter-btn ${eventFilter === 'life' ? 'active' : ''}`}
        onClick={() => handleFilterChange('life')}
      >
        生活
      </button>
      <button
        className={`filter-btn ${eventFilter === 'study' ? 'active' : ''}`}
        onClick={() => handleFilterChange('study')}
      >
        学习
      </button>
    </div>
  );
};

export default EventFilter;
