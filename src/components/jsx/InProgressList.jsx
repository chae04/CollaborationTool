import Column from './Column.jsx';

function InProgressList() {
    const data = [
        { id: 'card-1', content: 'In Progress1' },
        { id: 'card-2', content: 'In Progress2' },
        { id: 'card-3', content: 'In Progress3' }
    ];

    return (
        <div id='colBox'>
            <Column title="할 일" cards={data} />
        </div>
    );
}

export default InProgressList;