export default function SortButton({onSort}){
    return(
        <div className="sort-button">
            <button onClick={onSort}>
                Sort by Price: Low to High
                </button>
        </div>
    );
};