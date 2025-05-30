import React from 'react';
import '../css/Board.css';
import Column from './Column.jsx';

function Board() {
    const data = [
        {id: 'todo', title: '할 일', cards: [
            {id: 'card-1', content: '스크럼 제목 들어가기'},
            {id: 'card-2', content: '스크럼 제목 들어가기'},
            {id: 'card-3', content: '스크럼 제목 들어가기'},
            {id: 'card-4', content: '스크럼 제목 들어가기'},
            {id: 'card-5', content: '스크럼 제목 들어가기'},
            {id: 'card-6', content: '스크럼 제목 들어가기'},
            {id: 'card-7', content: '스크럼 제목 들어가기'},
            {id: 'card-8', content: '스크럼 제목 들어가기'},
            {id: 'card-9', content: '스크럼 제목 들어가기'},
            {id: 'card-10', content: '스크럼 제목 들어가기'},
            {id: 'card-11', content: '스크럼 제목 들어가기'},
            {id: 'card-12', content: '스크럼 제목 들어가기'},
            {id: 'card-13', content: '스크럼 제목 들어가기'},
            {id: 'card-14', content: '스크럼 제목 들어가기'},
            {id: 'card-15', content: '스크럼 제목 들어가기'},
            {id: 'card-16', content: '무엇을 완료해야합니까?'}
        ]},
        {id: 'in-progress', title: '진행 중', cards: [
            {id: 'card-3', content: '스크럼 1'}
        ]},
        {id: 'done', title: '완료', cards: [
            {id: 'card-4', content: '스크럼 2'},
            {id: 'card-5', content: '스크럼 3'}
        ]}
    ];

    return (
        <div id='colBox'>
            {data.map(column => (
                <Column key={column.id} title={column.title} cards={column.cards} />
            ))}
        </div>
    )
}

export default Board;