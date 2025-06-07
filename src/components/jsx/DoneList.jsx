import Column from './Column.jsx';

function DoneList() {
    const data = [
        { id: 'card-1', content: 'Done1' },
        { id: 'card-2', content: 'Done2' },
        { id: 'card-3', content: 'Done3' }
    ];

    return (
        <div id='colBox'>
            <Column title="할 일" cards={data} />
        </div>
    );
}

export default DoneList;