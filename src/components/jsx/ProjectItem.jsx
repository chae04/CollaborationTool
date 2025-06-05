import React from 'react';
import '../css/ProjectItem.css';

function ProjectItem({name, onClick}) {
    return (
        <div>
            <div className='projectItem' onClick={onClick}>
                {name}
            </div>
        </div>
    );
}

export default ProjectItem;