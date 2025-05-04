import React from 'react';
import '../css/ProjectItem.css';

function ProjectItem({name, onProjectSelect}) {
    return (
        <div>
            <div className='projectItem' onClick={() => onProjectSelect(name)}>
                {name}
            </div>
        </div>
    );
}

export default ProjectItem;