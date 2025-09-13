function Filter({ setFilteredStatus }) {
  return (
    <div className="mb-4 ">
      <ul className=" p-2 rounded inline-flex gap-2  ">
        <button
          className="bg-[#4f46e5] p-2 rounded-sm text-[#f9fafb]"
          onClick={(e) => setFilteredStatus(e.target.value)}
          value="All"
        >
          All
        </button>
        <button
          className="bg-[#dc2626] p-2 rounded-sm text-[#f9fafb]"
          onClick={(e) => setFilteredStatus(e.target.value)}
          value="New"
        >
          New
        </button>
        <button
          onClick={(e) => setFilteredStatus(e.target.value)}
          value="In Progress"
          className="bg-[#f59e0b] p-2 rounded-sm text-[#f9fafb]"
        >
          In Progress
        </button>
        <button
          onClick={(e) => setFilteredStatus(e.target.value)}
          value="Done"
          className="bg-[#16a34a] p-2 rounded-sm text-[#f9fafb]"
        >
          Done
        </button>
      </ul>
    </div>
  );
}

export default Filter;
