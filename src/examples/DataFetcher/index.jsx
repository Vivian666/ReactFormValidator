import { useState, useEffect, useCallback } from 'react';
import { useFetch } from '../../shared/hooks';
import { ExampleContainer } from '../../shared/components';
import './styles.css';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * 用户数据表格组件
 * @param {object} props
 * @param {array} props.data - 用户数据
 */
const UserTable = ({ data }) => {
  if (data.length === 0) {
    return (
      <tr>
        <td colSpan="3" className="no-results">No results found.</td>
      </tr>
    );
  }

  return data.map((item) => (
    <tr key={item.id}>
      <td>{item.name}</td>
      <td>{item.email}</td>
      <td>{item.address?.city || 'N/A'}</td>
    </tr>
  ));
};

/**
 * 搜索栏组件
 * @param {object} props
 * @param {string} props.value - 搜索值
 * @param {function} props.onChange - 变更回调
 */
const SearchBar = ({ value, onChange }) => (
  <div className="data-search-bar">
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder="Search by name"
    />
  </div>
);

/**
 * 示例10: API 数据获取
 * 演示数据获取、搜索过滤和自定义 Hook useFetch
 */
const DataFetcher = () => {
  const { data: users, loading, error, refetch } = useFetch(API_URL, {
    transform: (data) => data || [],
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    if (users) {
      if (searchQuery.trim() === '') {
        setFilteredData(users);
      } else {
        const filtered = users.filter((item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredData(filtered);
      }
    }
  }, [users, searchQuery]);

  const handleSearchChange = useCallback((event) => {
    setSearchQuery(event.target.value);
  }, []);

  return (
    <ExampleContainer title="User Data">
      <div className="data-fetcher-wrapper">
        {error && <div className="data-error">Error: {error}</div>}

        <SearchBar value={searchQuery} onChange={handleSearchChange} />

        {loading ? (
          <div className="data-loading">Loading...</div>
        ) : (
          <>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>City</th>
                </tr>
              </thead>
              <tbody>
                <UserTable data={filteredData} />
              </tbody>
            </table>

            <button className="refresh-btn" onClick={refetch}>
              Refresh Data
            </button>
          </>
        )}
      </div>
    </ExampleContainer>
  );
};

export default DataFetcher;
