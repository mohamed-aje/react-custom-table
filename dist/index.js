'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var jsxRuntime = require('react/jsx-runtime');
var react = require('react');
var md = require('react-icons/md');
var reactTooltip = require('react-tooltip');
var reactWindow = require('react-window');

function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c),
      u = i.value;
  } catch (n) {
    return void e(n);
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
  return function () {
    var t = this,
      e = arguments;
    return new Promise(function (r, o) {
      var a = n.apply(t, e);
      function _next(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
      }
      function _throw(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
      }
      _next(void 0);
    });
  };
}
function _createForOfIteratorHelper(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t) {
      e && (r = e);
      var n = 0,
        F = function () {};
      return {
        s: F,
        n: function () {
          return n >= r.length ? {
            done: true
          } : {
            done: false,
            value: r[n++]
          };
        },
        e: function (r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o,
    a = true,
    i = false;
  return {
    s: function () {
      e = e.call(r);
    },
    n: function () {
      var r = e.next();
      return a = r.done, r;
    },
    e: function (r) {
      i = true, o = r;
    },
    f: function () {
      try {
        if (!a) {
          var r = e.return;
          if (null != r && (r = r.call(e), Object(r) !== r)) throw TypeError("iterator result is not an object");
        }
      } finally {
        if (i) throw o;
      }
    }
  };
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _iterableToArray(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value);
    return o;
  }
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
  if (null != t) {
    var e,
      n,
      i,
      a,
      o = [],
      u = true,
      f = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) ; else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0);
    } catch (r) {
      f = true, n = r;
    } finally {
      try {
        if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return o;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o,
    r,
    i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _regenerator() {
  /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
  var e,
    t,
    r = "function" == typeof Symbol ? Symbol : {},
    n = r.iterator || "@@iterator",
    o = r.toStringTag || "@@toStringTag";
  function i(r, n, o, i) {
    var c = n && n.prototype instanceof Generator ? n : Generator,
      u = Object.create(c.prototype);
    return _regeneratorDefine(u, "_invoke", function (r, n, o) {
      var i,
        c,
        u,
        f = 0,
        p = o || [],
        y = false,
        G = {
          p: 0,
          n: 0,
          v: e,
          a: d,
          f: d.bind(e, 4),
          d: function (t, r) {
            return i = t, c = 0, u = e, G.n = r, a;
          }
        };
      function d(r, n) {
        for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) {
          var o,
            i = p[t],
            d = G.p,
            l = i[2];
          r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
        }
        if (o || r > 1) return a;
        throw y = true, n;
      }
      return function (o, p, l) {
        if (f > 1) throw TypeError("Generator is already running");
        for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) {
          i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u);
          try {
            if (f = 2, i) {
              if (c || (o = "next"), t = i[o]) {
                if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                if (!t.done) return t;
                u = t.value, c < 2 && (c = 0);
              } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
              i = e;
            } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
          } catch (t) {
            i = e, c = 1, u = t;
          } finally {
            f = 1;
          }
        }
        return {
          value: t,
          done: y
        };
      };
    }(r, o, i), true), u;
  }
  var a = {};
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}
  t = Object.getPrototypeOf;
  var c = [][n] ? t(t([][n]())) : (_regeneratorDefine(t = {}, n, function () {
      return this;
    }), t),
    u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
  function f(e) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
  }
  return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine(u), _regeneratorDefine(u, o, "Generator"), _regeneratorDefine(u, n, function () {
    return this;
  }), _regeneratorDefine(u, "toString", function () {
    return "[object Generator]";
  }), (_regenerator = function () {
    return {
      w: i,
      m: f
    };
  })();
}
function _regeneratorDefine(e, r, n, t) {
  var i = Object.defineProperty;
  try {
    i({}, "", {});
  } catch (e) {
    i = 0;
  }
  _regeneratorDefine = function (e, r, n, t) {
    function o(r, n) {
      _regeneratorDefine(e, r, function (e) {
        return this._invoke(r, n, e);
      });
    }
    r ? i ? i(e, r, {
      value: n,
      enumerable: !t,
      configurable: !t,
      writable: !t
    }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
  }, _regeneratorDefine(e, r, n, t);
}
function _slicedToArray(r, e) {
  return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _toConsumableArray(r) {
  var a = _iterableToArray(r);
  return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _toPrimitive(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}

/**
 * Default locale configuration
 */
var defaultLocale = {
  filterPlaceholder: "Search...",
  clearFilter: "Clear",
  noData: "No data available",
  noPermission: "No permission to view this data",
  loading: "Loading...",
  itemsPerPage: "Items per page",
  exportCSV: "Export CSV",
  copyTooltip: "Click to copy",
  copied: "Copied!",
  pagination: {
    previous: "Previous",
    next: "Next",
    page: "Page",
    total: "Total {total} items"
  },
  sort: {
    sortAsc: "Sort ascending",
    sortDesc: "Sort descending",
    cancelSort: "Cancel sort"
  },
  actions: {
    view: "View",
    edit: "Edit",
    "delete": "Delete",
    resetPassword: "Reset Password"
  }
};
/**
 * Default theme configuration
 */
var defaultTheme = {
  primaryColor: "#1d4ed8",
  borderColor: "#e1e8ed",
  headerBg: "#f8fafc",
  rowHoverBg: "#f1f5f9",
  selectedRowBg: "#e3f2fd",
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  borderRadius: "8px",
  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
};

/**
 * Custom hook for table sorting
 */
function useTableSort(data, initialSort) {
  var _useState = react.useState(initialSort || []),
    _useState2 = _slicedToArray(_useState, 2),
    sortConfig = _useState2[0],
    setSortConfig = _useState2[1];
  var sortedData = react.useMemo(function () {
    if (sortConfig.length === 0) return data;
    return _toConsumableArray(data).sort(function (a, b) {
      var _iterator = _createForOfIteratorHelper(sortConfig),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var config = _step.value;
          var key = config.key,
            direction = config.direction,
            sorter = config.sorter;
          var comparison = 0;
          if (sorter) {
            comparison = sorter(a, b);
          } else {
            var aValue = getNestedValue(a, key);
            var bValue = getNestedValue(b, key);
            if (aValue < bValue) comparison = -1;else if (aValue > bValue) comparison = 1;
          }
          if (comparison !== 0) {
            return direction === "asc" ? comparison : -comparison;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return 0;
    });
  }, [data, sortConfig]);
  var handleSort = react.useCallback(function (key) {
    var multiSort = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    setSortConfig(function (prevConfig) {
      var existingIndex = prevConfig.findIndex(function (config) {
        return config.key === key;
      });
      if (!multiSort) {
        // Single column sort
        if (existingIndex >= 0) {
          var existing = prevConfig[existingIndex];
          if (existing.direction === "asc") {
            return [_objectSpread2(_objectSpread2({}, existing), {}, {
              direction: "desc"
            })];
          } else {
            return [];
          }
        } else {
          return [{
            key: key,
            direction: "asc"
          }];
        }
      } else {
        // Multi-column sort
        var newConfig = _toConsumableArray(prevConfig);
        if (existingIndex >= 0) {
          var _existing = newConfig[existingIndex];
          if (_existing.direction === "asc") {
            newConfig[existingIndex] = _objectSpread2(_objectSpread2({}, _existing), {}, {
              direction: "desc"
            });
          } else {
            newConfig.splice(existingIndex, 1);
          }
        } else {
          newConfig.push({
            key: key,
            direction: "asc"
          });
        }
        return newConfig;
      }
    });
  }, []);
  var resetSort = react.useCallback(function () {
    setSortConfig([]);
  }, []);
  return {
    sortedData: sortedData,
    sortConfig: sortConfig,
    handleSort: handleSort,
    resetSort: resetSort,
    setSortConfig: setSortConfig
  };
}
/**
 * Custom hook for table filtering
 */
function useTableFilter(data, initialFilters) {
  var _useState3 = react.useState(initialFilters || []),
    _useState4 = _slicedToArray(_useState3, 2),
    filterConfig = _useState4[0],
    setFilterConfig = _useState4[1];
  var _useState5 = react.useState(""),
    _useState6 = _slicedToArray(_useState5, 2),
    globalSearchTerm = _useState6[0],
    setGlobalSearchTerm = _useState6[1];
  var filteredData = react.useMemo(function () {
    var filtered = data;
    // Apply column filters
    if (filterConfig.length > 0) {
      filtered = filtered.filter(function (record) {
        return filterConfig.every(function (filter) {
          var key = filter.key,
            value = filter.value,
            type = filter.type,
            filterFn = filter.filterFn;
          if (!value && value !== 0) return true;
          if (filterFn) {
            return filterFn(value, record);
          }
          var recordValue = getNestedValue(record, key);
          switch (type) {
            case "text":
              return String(recordValue).toLowerCase().includes(String(value).toLowerCase());
            case "select":
              return recordValue === value;
            case "number":
              return Number(recordValue) === Number(value);
            case "dateRange":
              if (Array.isArray(value) && value.length === 2) {
                var recordDate = new Date(recordValue);
                var _value$map = value.map(function (d) {
                    return new Date(d);
                  }),
                  _value$map2 = _slicedToArray(_value$map, 2),
                  start = _value$map2[0],
                  end = _value$map2[1];
                return recordDate >= start && recordDate <= end;
              }
              return true;
            default:
              return true;
          }
        });
      });
    }
    // Apply global search
    if (globalSearchTerm) {
      var searchTerm = globalSearchTerm.toLowerCase();
      filtered = filtered.filter(function (record) {
        return Object.values(record).some(function (value) {
          return String(value).toLowerCase().includes(searchTerm);
        });
      });
    }
    return filtered;
  }, [data, filterConfig, globalSearchTerm]);
  var handleFilter = react.useCallback(function (key, value) {
    var type = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "text";
    setFilterConfig(function (prevConfig) {
      var existingIndex = prevConfig.findIndex(function (config) {
        return config.key === key;
      });
      if (!value && value !== 0) {
        // Remove filter
        if (existingIndex >= 0) {
          return prevConfig.filter(function (_, index) {
            return index !== existingIndex;
          });
        }
        return prevConfig;
      }
      var newFilter = {
        key: key,
        value: value,
        type: type
      };
      if (existingIndex >= 0) {
        // Update existing filter
        var newConfig = _toConsumableArray(prevConfig);
        newConfig[existingIndex] = newFilter;
        return newConfig;
      } else {
        // Add new filter
        return [].concat(_toConsumableArray(prevConfig), [newFilter]);
      }
    });
  }, []);
  var clearFilter = react.useCallback(function (key) {
    if (key) {
      setFilterConfig(function (prevConfig) {
        return prevConfig.filter(function (config) {
          return config.key !== key;
        });
      });
    } else {
      setFilterConfig([]);
      setGlobalSearchTerm("");
    }
  }, []);
  var clearAllFilters = react.useCallback(function () {
    setFilterConfig([]);
    setGlobalSearchTerm("");
  }, []);
  return {
    filteredData: filteredData,
    filterConfig: filterConfig,
    globalSearchTerm: globalSearchTerm,
    handleFilter: handleFilter,
    clearFilter: clearFilter,
    clearAllFilters: clearAllFilters,
    setGlobalSearchTerm: setGlobalSearchTerm,
    setFilterConfig: setFilterConfig
  };
}
/**
 * Custom hook for table pagination
 */
function useTablePagination(data) {
  var initialPageSize = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 10;
  var _useState7 = react.useState(1),
    _useState8 = _slicedToArray(_useState7, 2),
    current = _useState8[0],
    setCurrent = _useState8[1];
  var _useState9 = react.useState(initialPageSize),
    _useState0 = _slicedToArray(_useState9, 2),
    pageSize = _useState0[0],
    setPageSize = _useState0[1];
  var paginatedData = react.useMemo(function () {
    var startIndex = (current - 1) * pageSize;
    return data.slice(startIndex, startIndex + pageSize);
  }, [data, current, pageSize]);
  var totalPages = react.useMemo(function () {
    return Math.ceil(data.length / pageSize);
  }, [data.length, pageSize]);
  var handlePageChange = react.useCallback(function (page) {
    setCurrent(page);
  }, []);
  var handlePageSizeChange = react.useCallback(function (newPageSize) {
    setPageSize(newPageSize);
    setCurrent(1); // Reset to first page
  }, []);
  var resetPagination = react.useCallback(function () {
    setCurrent(1);
  }, []);
  // Reset to first page when data changes
  react.useEffect(function () {
    setCurrent(1);
  }, [data.length]);
  return {
    paginatedData: paginatedData,
    current: current,
    pageSize: pageSize,
    totalPages: totalPages,
    total: data.length,
    handlePageChange: handlePageChange,
    handlePageSizeChange: handlePageSizeChange,
    resetPagination: resetPagination
  };
}
/**
 * Custom hook for table selection
 */
function useTableSelection(data) {
  var rowKey = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "id";
  var type = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "checkbox";
  var _useState1 = react.useState([]),
    _useState10 = _slicedToArray(_useState1, 2),
    selectedKeys = _useState10[0],
    setSelectedKeys = _useState10[1];
  var getRowKey = react.useCallback(function (record, index) {
    return typeof rowKey === "function" ? rowKey(record, index) : record[rowKey] || index;
  }, [rowKey]);
  var selectedRows = react.useMemo(function () {
    return data.filter(function (record, index) {
      var key = getRowKey(record, index);
      return selectedKeys.includes(key);
    });
  }, [data, selectedKeys, getRowKey]);
  var handleSelect = react.useCallback(function (record, index, selected) {
    var key = getRowKey(record, index);
    if (type === "radio") {
      setSelectedKeys(selected ? [key] : []);
    } else {
      setSelectedKeys(function (prev) {
        return selected ? [].concat(_toConsumableArray(prev), [key]) : prev.filter(function (k) {
          return k !== key;
        });
      });
    }
  }, [getRowKey, type]);
  var handleSelectAll = react.useCallback(function (selected) {
    if (type === "checkbox") {
      setSelectedKeys(selected ? data.map(function (record, index) {
        return getRowKey(record, index);
      }) : []);
    }
  }, [data, getRowKey, type]);
  var isSelected = react.useCallback(function (record, index) {
    var key = getRowKey(record, index);
    return selectedKeys.includes(key);
  }, [selectedKeys, getRowKey]);
  var isAllSelected = react.useMemo(function () {
    return data.length > 0 && selectedKeys.length === data.length;
  }, [data.length, selectedKeys.length]);
  var isIndeterminate = react.useMemo(function () {
    return selectedKeys.length > 0 && selectedKeys.length < data.length;
  }, [data.length, selectedKeys.length]);
  var clearSelection = react.useCallback(function () {
    setSelectedKeys([]);
  }, []);
  return {
    selectedKeys: selectedKeys,
    selectedRows: selectedRows,
    handleSelect: handleSelect,
    handleSelectAll: handleSelectAll,
    isSelected: isSelected,
    isAllSelected: isAllSelected,
    isIndeterminate: isIndeterminate,
    clearSelection: clearSelection,
    setSelectedKeys: setSelectedKeys
  };
}
/**
 * Utility function to get nested object values
 */
function getNestedValue(obj, path) {
  return path.split(".").reduce(function (current, key) {
    return current === null || current === void 0 ? void 0 : current[key];
  }, obj);
}
/**
 * Utility function to debounce function calls
 */
function useDebounce(value, delay) {
  var _useState11 = react.useState(value),
    _useState12 = _slicedToArray(_useState11, 2),
    debouncedValue = _useState12[0],
    setDebouncedValue = _useState12[1];
  react.useEffect(function () {
    var handler = setTimeout(function () {
      setDebouncedValue(value);
    }, delay);
    return function () {
      clearTimeout(handler);
    };
  }, [value, delay]);
  return debouncedValue;
}
/**
 * Custom hook for localStorage persistence
 */
function useLocalStorage(key, initialValue) {
  var _useState13 = react.useState(function () {
      try {
        var item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
      } catch (error) {
        console.warn("Error reading localStorage key \"".concat(key, "\":"), error);
        return initialValue;
      }
    }),
    _useState14 = _slicedToArray(_useState13, 2),
    storedValue = _useState14[0],
    setStoredValue = _useState14[1];
  var setValue = react.useCallback(function (value) {
    try {
      var valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn("Error setting localStorage key \"".concat(key, "\":"), error);
    }
  }, [key, storedValue]);
  return [storedValue, setValue];
}
/**
 * Export utilities
 */
var exportUtils = {
  /**
   * Convert data to CSV format
   */
  toCSV: function toCSV(data, columns) {
    var headers = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : columns;
    var csvHeaders = headers.join(",");
    var csvRows = data.map(function (row) {
      return columns.map(function (col) {
        var value = getNestedValue(row, col);
        // Escape commas and quotes in CSV
        var stringValue = String(value !== null && value !== void 0 ? value : "");
        return stringValue.includes(",") || stringValue.includes('"') ? "\"".concat(stringValue.replace(/"/g, '""'), "\"") : stringValue;
      }).join(",");
    });
    return [csvHeaders].concat(_toConsumableArray(csvRows)).join("\n");
  },
  /**
   * Download CSV file
   */
  downloadCSV: function downloadCSV(csvContent) {
    var filename = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "table-data.csv";
    var blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    });
    var link = document.createElement("a");
    if (link.download !== undefined) {
      var url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", filename);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  }
};

var modules_a3d40e77 = {"paginationContainer":"Pagination_module_paginationContainer__056667d3","totalInfo":"Pagination_module_totalInfo__056667d3","paginationControls":"Pagination_module_paginationControls__056667d3","pageButton":"Pagination_module_pageButton__056667d3","disabled":"Pagination_module_disabled__056667d3","pageNumbers":"Pagination_module_pageNumbers__056667d3","pageNumber":"Pagination_module_pageNumber__056667d3","active":"Pagination_module_active__056667d3","pageSizeChanger":"Pagination_module_pageSizeChanger__056667d3","pageSizeSelect":"Pagination_module_pageSizeSelect__056667d3","quickJumper":"Pagination_module_quickJumper__056667d3","jumpInput":"Pagination_module_jumpInput__056667d3"};

var Pagination = function Pagination(_ref) {
  var current = _ref.current,
    total = _ref.total,
    pageSize = _ref.pageSize,
    totalPages = _ref.totalPages,
    onChange = _ref.onChange,
    onPageSizeChange = _ref.onPageSizeChange,
    _ref$showSizeChanger = _ref.showSizeChanger,
    showSizeChanger = _ref$showSizeChanger === void 0 ? true : _ref$showSizeChanger,
    _ref$showQuickJumper = _ref.showQuickJumper,
    showQuickJumper = _ref$showQuickJumper === void 0 ? false : _ref$showQuickJumper,
    _ref$showTotal = _ref.showTotal,
    showTotal = _ref$showTotal === void 0 ? true : _ref$showTotal,
    locale = _ref.locale,
    _ref$testId = _ref.testId,
    testId = _ref$testId === void 0 ? "pagination" : _ref$testId;
  var startIndex = (current - 1) * pageSize + 1;
  var endIndex = Math.min(current * pageSize, total);
  var renderTotal = function renderTotal() {
    if (showTotal === false) return null;
    if (typeof showTotal === "function") {
      return showTotal(total, [startIndex, endIndex]);
    }
    return jsxRuntime.jsxs("span", {
      className: modules_a3d40e77.totalInfo,
      children: ["Showing ", startIndex, " to ", endIndex, " of ", total, " entries"]
    });
  };
  var renderPageNumbers = function renderPageNumbers() {
    var pages = [];
    var maxVisiblePages = 5;
    var startPage = Math.max(1, current - Math.floor(maxVisiblePages / 2));
    var endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    var _loop = function _loop(i) {
      pages.push(jsxRuntime.jsx("button", {
        className: "".concat(modules_a3d40e77.pageNumber, " ").concat(i === current ? modules_a3d40e77.active : ""),
        onClick: function onClick() {
          return onChange(i);
        },
        "data-testid": "".concat(testId, "-page-").concat(i),
        children: i
      }, i));
    };
    for (var i = startPage; i <= endPage; i++) {
      _loop(i);
    }
    return pages;
  };
  if (totalPages <= 1) return null;
  return jsxRuntime.jsxs("div", {
    className: modules_a3d40e77.paginationContainer,
    "data-testid": testId,
    children: [renderTotal(), jsxRuntime.jsxs("div", {
      className: modules_a3d40e77.paginationControls,
      children: [jsxRuntime.jsx("button", {
        className: "".concat(modules_a3d40e77.pageButton, " ").concat(current === 1 ? modules_a3d40e77.disabled : ""),
        onClick: function onClick() {
          return onChange(1);
        },
        disabled: current === 1,
        "data-testid": "".concat(testId, "-first"),
        title: "First Page",
        children: jsxRuntime.jsx(md.MdFirstPage, {})
      }), jsxRuntime.jsxs("button", {
        className: "".concat(modules_a3d40e77.pageButton, " ").concat(current === 1 ? modules_a3d40e77.disabled : ""),
        onClick: function onClick() {
          return onChange(current - 1);
        },
        disabled: current === 1,
        "data-testid": "".concat(testId, "-previous"),
        title: locale.pagination.previous,
        children: [jsxRuntime.jsx(md.MdNavigateBefore, {}), locale.pagination.previous]
      }), jsxRuntime.jsx("div", {
        className: modules_a3d40e77.pageNumbers,
        children: renderPageNumbers()
      }), jsxRuntime.jsxs("button", {
        className: "".concat(modules_a3d40e77.pageButton, " ").concat(current === totalPages ? modules_a3d40e77.disabled : ""),
        onClick: function onClick() {
          return onChange(current + 1);
        },
        disabled: current === totalPages,
        "data-testid": "".concat(testId, "-next"),
        title: locale.pagination.next,
        children: [locale.pagination.next, jsxRuntime.jsx(md.MdNavigateNext, {})]
      }), jsxRuntime.jsx("button", {
        className: "".concat(modules_a3d40e77.pageButton, " ").concat(current === totalPages ? modules_a3d40e77.disabled : ""),
        onClick: function onClick() {
          return onChange(totalPages);
        },
        disabled: current === totalPages,
        "data-testid": "".concat(testId, "-last"),
        title: "Last Page",
        children: jsxRuntime.jsx(md.MdLastPage, {})
      })]
    }), showSizeChanger && onPageSizeChange && jsxRuntime.jsx("div", {
      className: modules_a3d40e77.pageSizeChanger,
      children: jsxRuntime.jsx("select", {
        "aria-label": locale.itemsPerPage,
        value: pageSize,
        onChange: function onChange(e) {
          return onPageSizeChange(Number(e.target.value));
        },
        className: modules_a3d40e77.pageSizeSelect,
        "data-testid": "".concat(testId, "-page-size"),
        children: [10, 25, 50, 100].map(function (size) {
          return jsxRuntime.jsxs("option", {
            value: size,
            children: [size, " / page"]
          }, size);
        })
      })
    }), showQuickJumper && jsxRuntime.jsxs("div", {
      className: modules_a3d40e77.quickJumper,
      children: [jsxRuntime.jsx("span", {
        children: "Go to"
      }), jsxRuntime.jsx("input", {
        type: "number",
        min: 1,
        max: totalPages,
        className: modules_a3d40e77.jumpInput,
        onKeyPress: function onKeyPress(e) {
          if (e.key === "Enter") {
            var page = parseInt(e.target.value);
            if (page >= 1 && page <= totalPages) {
              onChange(page);
              e.target.value = "";
            }
          }
        },
        "data-testid": "".concat(testId, "-quick-jump")
      })]
    })]
  });
};

var modules_69f40c1c = {"filterContainer":"ColumnFilter_module_filterContainer__0b6f23d2","filterContent":"ColumnFilter_module_filterContent__0b6f23d2","filterInput":"ColumnFilter_module_filterInput__0b6f23d2","filterSelect":"ColumnFilter_module_filterSelect__0b6f23d2","dateRangeContainer":"ColumnFilter_module_dateRangeContainer__0b6f23d2","dateInput":"ColumnFilter_module_dateInput__0b6f23d2","dateSeparator":"ColumnFilter_module_dateSeparator__0b6f23d2","filterActions":"ColumnFilter_module_filterActions__0b6f23d2","applyButton":"ColumnFilter_module_applyButton__0b6f23d2","clearButton":"ColumnFilter_module_clearButton__0b6f23d2"};

var ColumnFilter = function ColumnFilter(_ref) {
  var column = _ref.column,
    value = _ref.value,
    onChange = _ref.onChange,
    onClear = _ref.onClear,
    locale = _ref.locale;
  var _useState = react.useState(value || ""),
    _useState2 = _slicedToArray(_useState, 2),
    localValue = _useState2[0],
    setLocalValue = _useState2[1];
  var _useState3 = react.useState(Array.isArray(value) && value.length === 2 ? value : ["", ""]),
    _useState4 = _slicedToArray(_useState3, 2),
    dateRange = _useState4[0],
    setDateRange = _useState4[1];
  var handleApply = function handleApply() {
    if (column.filterType === "dateRange") {
      onChange(dateRange.every(function (date) {
        return date;
      }) ? dateRange : null);
    } else {
      onChange(localValue || null);
    }
  };
  var handleClear = function handleClear() {
    setLocalValue("");
    setDateRange(["", ""]);
    onClear();
  };
  var renderFilterInput = function renderFilterInput() {
    var _a;
    switch (column.filterType) {
      case "select":
        return jsxRuntime.jsxs("select", {
          "aria-label": "Filter ".concat(column.title),
          value: localValue,
          onChange: function onChange(e) {
            return setLocalValue(e.target.value);
          },
          className: modules_69f40c1c.filterSelect,
          children: [jsxRuntime.jsx("option", {
            value: "",
            children: locale.clearFilter
          }), (_a = column.filterOptions) === null || _a === void 0 ? void 0 : _a.map(function (option) {
            return jsxRuntime.jsx("option", {
              value: option.value,
              children: option.label
            }, option.value);
          })]
        });
      case "number":
        return jsxRuntime.jsx("input", {
          type: "number",
          "aria-label": "Filter ".concat(column.title),
          value: localValue,
          onChange: function onChange(e) {
            return setLocalValue(e.target.value);
          },
          placeholder: locale.filterPlaceholder,
          className: modules_69f40c1c.filterInput
        });
      case "dateRange":
        return jsxRuntime.jsxs("div", {
          className: modules_69f40c1c.dateRangeContainer,
          children: [jsxRuntime.jsx("input", {
            type: "date",
            "aria-label": "".concat(column.title, " start date filter"),
            value: dateRange[0],
            onChange: function onChange(e) {
              return setDateRange([e.target.value, dateRange[1]]);
            },
            className: modules_69f40c1c.dateInput
          }), jsxRuntime.jsx("span", {
            className: modules_69f40c1c.dateSeparator,
            children: "to"
          }), jsxRuntime.jsx("input", {
            type: "date",
            "aria-label": "".concat(column.title, " end date filter"),
            value: dateRange[1],
            onChange: function onChange(e) {
              return setDateRange([dateRange[0], e.target.value]);
            },
            className: modules_69f40c1c.dateInput
          })]
        });
      default:
        return jsxRuntime.jsx("input", {
          type: "text",
          "aria-label": "Filter ".concat(column.title),
          value: localValue,
          onChange: function onChange(e) {
            return setLocalValue(e.target.value);
          },
          placeholder: "".concat(locale.filterPlaceholder, " ").concat(column.title.toLowerCase(), "..."),
          className: modules_69f40c1c.filterInput
        });
    }
  };
  return jsxRuntime.jsx("div", {
    className: modules_69f40c1c.filterContainer,
    onClick: function onClick(e) {
      return e.stopPropagation();
    },
    children: jsxRuntime.jsxs("div", {
      className: modules_69f40c1c.filterContent,
      children: [renderFilterInput(), jsxRuntime.jsxs("div", {
        className: modules_69f40c1c.filterActions,
        children: [jsxRuntime.jsx("button", {
          type: "button",
          "aria-label": "Apply ".concat(column.title, " filter"),
          onClick: handleApply,
          className: modules_69f40c1c.applyButton,
          title: "Apply Filter",
          children: jsxRuntime.jsx(md.MdCheck, {
            size: 18
          })
        }), jsxRuntime.jsx("button", {
          type: "button",
          "aria-label": "Clear ".concat(column.title, " filter"),
          onClick: handleClear,
          className: modules_69f40c1c.clearButton,
          title: locale.clearFilter,
          children: jsxRuntime.jsx(md.MdClose, {
            size: 18
          })
        })]
      })]
    })
  });
};

var modules_493f5509 = {"mobileCardContainer":"MobileCard_module_mobileCardContainer__26d45206","card":"MobileCard_module_card__26d45206","cardSelection":"MobileCard_module_cardSelection__26d45206","cardCheckbox":"MobileCard_module_cardCheckbox__26d45206","cardBody":"MobileCard_module_cardBody__26d45206","cardField":"MobileCard_module_cardField__26d45206","cardLabel":"MobileCard_module_cardLabel__26d45206","cardValue":"MobileCard_module_cardValue__26d45206","cardActions":"MobileCard_module_cardActions__26d45206","cardActionButton":"MobileCard_module_cardActionButton__26d45206","cardActionButtonprimary":"MobileCard_module_cardActionButtonprimary__26d45206","cardActionButtondanger":"MobileCard_module_cardActionButtondanger__26d45206","cardActionButtonlink":"MobileCard_module_cardActionButtonlink__26d45206","mobileEmptyState":"MobileCard_module_mobileEmptyState__26d45206"};

function MobileCard(_ref) {
  var data = _ref.data,
    columns = _ref.columns,
    _ref$actions = _ref.actions,
    actions = _ref$actions === void 0 ? [] : _ref$actions,
    selection = _ref.selection,
    locale = _ref.locale,
    theme = _ref.theme,
    onRowClick = _ref.onRowClick,
    _ref$testId = _ref.testId,
    testId = _ref$testId === void 0 ? "mobile-card" : _ref$testId;
  var renderCardContent = function renderCardContent(record, index) {
    return jsxRuntime.jsxs("div", {
      className: modules_493f5509.card,
      onClick: function onClick(e) {
        return onRowClick === null || onRowClick === void 0 ? void 0 : onRowClick(record, index, e);
      },
      "data-testid": "".concat(testId, "-item-").concat(index),
      children: [selection && jsxRuntime.jsx("div", {
        className: modules_493f5509.cardSelection,
        children: jsxRuntime.jsx("input", {
          type: "checkbox",
          checked: selection.isSelected(record, index),
          onChange: function onChange(e) {
            return selection.handleSelect(record, index, e.target.checked);
          },
          className: modules_493f5509.cardCheckbox
        })
      }), jsxRuntime.jsx("div", {
        className: modules_493f5509.cardBody,
        children: columns.map(function (column) {
          if (column.hidden) return null;
          var value = column.dataIndex ? typeof column.dataIndex === "function" ? column.dataIndex(record, index) : getNestedValue(record, column.dataIndex) : record[column.key];
          return jsxRuntime.jsxs("div", {
            className: modules_493f5509.cardField,
            children: [jsxRuntime.jsxs("span", {
              className: modules_493f5509.cardLabel,
              children: [column.title, ":"]
            }), jsxRuntime.jsx("span", {
              className: modules_493f5509.cardValue,
              children: column.render ? column.render(value, record, index) : String(value || "")
            })]
          }, column.key);
        })
      }), actions.length > 0 && jsxRuntime.jsx("div", {
        className: modules_493f5509.cardActions,
        children: actions.map(function (action) {
          return jsxRuntime.jsxs("button", {
            className: "".concat(modules_493f5509.cardActionButton, " ").concat(modules_493f5509["cardActionButton".concat(action.type || "default")]),
            onClick: function onClick(e) {
              e.stopPropagation();
              action.onClick(record, index);
            },
            disabled: typeof action.disabled === "function" ? action.disabled(record, index) : action.disabled,
            title: action.tooltip,
            children: [action.icon, jsxRuntime.jsx("span", {
              children: action.label
            })]
          }, action.key);
        })
      })]
    }, index);
  };
  if (data.length === 0) {
    return jsxRuntime.jsx("div", {
      className: modules_493f5509.mobileEmptyState,
      "data-testid": "".concat(testId, "-empty"),
      children: jsxRuntime.jsx("p", {
        children: locale.noData
      })
    });
  }
  return jsxRuntime.jsx("div", {
    className: modules_493f5509.mobileCardContainer,
    style: {
      borderColor: theme.borderColor,
      borderRadius: theme.borderRadius,
      boxShadow: theme.boxShadow,
      fontFamily: theme.fontFamily
    },
    "data-testid": testId,
    children: data.map(renderCardContent)
  });
}

var modules_a30a15d1 = {"virtualizedContainer":"VirtualizedTable_module_virtualizedContainer__3602dba0","virtualizedHeader":"VirtualizedTable_module_virtualizedHeader__3602dba0","virtualHeaderCell":"VirtualizedTable_module_virtualHeaderCell__3602dba0","virtualizedList":"VirtualizedTable_module_virtualizedList__3602dba0","virtualRow":"VirtualizedTable_module_virtualRow__3602dba0","virtualCell":"VirtualizedTable_module_virtualCell__3602dba0","virtualizedEmptyState":"VirtualizedTable_module_virtualizedEmptyState__3602dba0"};

function Row(_ref) {
  var index = _ref.index,
    style = _ref.style,
    data = _ref.data;
  var items = data.items,
    columns = data.columns;
  var record = items[index];
  return jsxRuntime.jsx("div", {
    style: style,
    className: modules_a30a15d1.virtualRow,
    children: columns.map(function (column) {
      var value = column.dataIndex ? typeof column.dataIndex === "function" ? column.dataIndex(record, index) : getNestedValue(record, column.dataIndex) : record[column.key];
      return jsxRuntime.jsx("div", {
        className: modules_a30a15d1.virtualCell,
        style: {
          width: column.width || "auto",
          textAlign: column.align || "left"
        },
        children: column.render ? column.render(value, record, index) : String(value || "")
      }, column.key);
    })
  });
}
function VirtualizedTable(_ref2) {
  var data = _ref2.data,
    columns = _ref2.columns,
    rowHeight = _ref2.rowHeight,
    height = _ref2.height,
    locale = _ref2.locale,
    theme = _ref2.theme,
    _ref2$testId = _ref2.testId,
    testId = _ref2$testId === void 0 ? "virtualized-table" : _ref2$testId;
  var itemData = react.useMemo(function () {
    return {
      items: data,
      columns: columns.filter(function (col) {
        return !col.hidden;
      })
    };
  }, [data, columns]);
  if (data.length === 0) {
    return jsxRuntime.jsx("div", {
      className: modules_a30a15d1.virtualizedEmptyState,
      "data-testid": "".concat(testId, "-empty"),
      children: jsxRuntime.jsx("p", {
        children: locale.noData
      })
    });
  }
  return jsxRuntime.jsxs("div", {
    className: modules_a30a15d1.virtualizedContainer,
    style: {
      borderColor: theme.borderColor,
      borderRadius: theme.borderRadius,
      boxShadow: theme.boxShadow,
      fontFamily: theme.fontFamily
    },
    "data-testid": testId,
    children: [jsxRuntime.jsx("div", {
      className: modules_a30a15d1.virtualizedHeader,
      children: itemData.columns.map(function (column) {
        return jsxRuntime.jsx("div", {
          className: modules_a30a15d1.virtualHeaderCell,
          style: {
            width: column.width || "auto",
            textAlign: column.align || "left",
            backgroundColor: theme.headerBg
          },
          children: column.title
        }, column.key);
      })
    }), jsxRuntime.jsx(reactWindow.FixedSizeList, {
      height: height,
      width: "100%",
      itemCount: data.length,
      itemSize: rowHeight,
      itemData: itemData,
      className: modules_a30a15d1.virtualizedList,
      children: Row
    })]
  });
}

var modules_2e8406c7 = {"tableContainer":"Table_module_tableContainer__5b141d47","containerHeader":"Table_module_containerHeader__5b141d47","tableTitle":"Table_module_tableTitle__5b141d47","tableControls":"Table_module_tableControls__5b141d47","globalSearch":"Table_module_globalSearch__5b141d47","searchInput":"Table_module_searchInput__5b141d47","clearSearchButton":"Table_module_clearSearchButton__5b141d47","clearFiltersButton":"Table_module_clearFiltersButton__5b141d47","exportButton":"Table_module_exportButton__5b141d47","recordSummaryWrapper":"Table_module_recordSummaryWrapper__5b141d47","recordSummary":"Table_module_recordSummary__5b141d47","itemsPerPageContainer":"Table_module_itemsPerPageContainer__5b141d47","itemsPerPageLabel":"Table_module_itemsPerPageLabel__5b141d47","tableWrapper":"Table_module_tableWrapper__5b141d47","table":"Table_module_table__5b141d47","stickyHeader":"Table_module_stickyHeader__5b141d47","tableHeader":"Table_module_tableHeader__5b141d47","columnResizeHandle":"Table_module_columnResizeHandle__5b141d47","headerContent":"Table_module_headerContent__5b141d47","headerTitle":"Table_module_headerTitle__5b141d47","sortIcon":"Table_module_sortIcon__5b141d47","sortIconActive":"Table_module_sortIconActive__5b141d47","filterIcon":"Table_module_filterIcon__5b141d47","filterButton":"Table_module_filterButton__5b141d47","filterIconActive":"Table_module_filterIconActive__5b141d47","tableRow":"Table_module_tableRow__5b141d47","selectedRow":"Table_module_selectedRow__5b141d47","tableCell":"Table_module_tableCell__5b141d47","copyableCell":"Table_module_copyableCell__5b141d47","copyableContent":"Table_module_copyableContent__5b141d47","copyIcon":"Table_module_copyIcon__5b141d47","checkboxContainer":"Table_module_checkboxContainer__5b141d47","checkbox":"Table_module_checkbox__5b141d47","disabled":"Table_module_disabled__5b141d47","actionsContainer":"Table_module_actionsContainer__5b141d47","actionButton":"Table_module_actionButton__5b141d47","actionButtonprimary":"Table_module_actionButtonprimary__5b141d47","actionButtondanger":"Table_module_actionButtondanger__5b141d47","actionButtonlink":"Table_module_actionButtonlink__5b141d47","stickyColumn":"Table_module_stickyColumn__5b141d47","emptyState":"Table_module_emptyState__5b141d47","emptyStateContent":"Table_module_emptyStateContent__5b141d47","emptyStateIcon":"Table_module_emptyStateIcon__5b141d47","loadingContainer":"Table_module_loadingContainer__5b141d47","loadingSpinner":"Table_module_loadingSpinner__5b141d47","spinner":"Table_module_spinner__5b141d47","spin":"Table_module_spin__5b141d47","noPermission":"Table_module_noPermission__5b141d47","tableInfo":"Table_module_tableInfo__5b141d47","paginationContainer":"Table_module_paginationContainer__5b141d47","pagination":"Table_module_pagination__5b141d47","active":"Table_module_active__5b141d47","paginationLink":"Table_module_paginationLink__5b141d47","paginationDisabled":"Table_module_paginationDisabled__5b141d47","disabledPagination":"Table_module_disabledPagination__5b141d47","warn":"Table_module_warn__5b141d47","infoSection":"Table_module_infoSection__5b141d47","flightName":"Table_module_flightName__5b141d47","carrier":"Table_module_carrier__5b141d47","flightDetail":"Table_module_flightDetail__5b141d47","title":"Table_module_title__5b141d47","columnHeader":"Table_module_columnHeader__5b141d47","editIcon":"Table_module_editIcon__5b141d47"};

var _excluded = ["columns", "data", "title", "loading", "loadingComponent", "pagination", "sortConfig", "multiSort", "filterConfig", "globalSearch", "searchPlaceholder", "actions", "rowSelection", "rowKey", "rowClassName", "rowStyle", "tableStyle", "containerStyle", "theme", "locale", "exportConfig", "virtualization", "responsive", "mobileCardView", "stickyHeader", "stickyColumns", "resizable", "reorderable", "emptyState", "permissions", "onSort", "onFilter", "onPaginationChange", "onRowClick", "onRowDoubleClick", "onRowContextMenu", "onColumnResize", "onColumnReorder", "onExport", "aria-label", "aria-describedby", "data-testid"];
function Table(_ref) {
  var columns = _ref.columns,
    _ref$data = _ref.data,
    data = _ref$data === void 0 ? [] : _ref$data,
    title = _ref.title,
    _ref$loading = _ref.loading,
    loading = _ref$loading === void 0 ? false : _ref$loading,
    loadingComponent = _ref.loadingComponent,
    _ref$pagination = _ref.pagination,
    pagination = _ref$pagination === void 0 ? {
      pageSize: 10,
      showSizeChanger: true
    } : _ref$pagination,
    _ref$sortConfig = _ref.sortConfig,
    initialSortConfig = _ref$sortConfig === void 0 ? [] : _ref$sortConfig,
    _ref$multiSort = _ref.multiSort,
    multiSort = _ref$multiSort === void 0 ? false : _ref$multiSort,
    _ref$filterConfig = _ref.filterConfig,
    initialFilterConfig = _ref$filterConfig === void 0 ? [] : _ref$filterConfig,
    _ref$globalSearch = _ref.globalSearch,
    globalSearch = _ref$globalSearch === void 0 ? true : _ref$globalSearch,
    searchPlaceholder = _ref.searchPlaceholder,
    _ref$actions = _ref.actions,
    actions = _ref$actions === void 0 ? [] : _ref$actions,
    rowSelection = _ref.rowSelection,
    _ref$rowKey = _ref.rowKey,
    rowKey = _ref$rowKey === void 0 ? "id" : _ref$rowKey,
    rowClassName = _ref.rowClassName,
    rowStyle = _ref.rowStyle,
    tableStyle = _ref.tableStyle,
    containerStyle = _ref.containerStyle,
    _ref$theme = _ref.theme,
    theme = _ref$theme === void 0 ? {} : _ref$theme,
    _ref$locale = _ref.locale,
    locale = _ref$locale === void 0 ? {} : _ref$locale,
    exportConfig = _ref.exportConfig,
    _ref$virtualization = _ref.virtualization,
    virtualization = _ref$virtualization === void 0 ? {
      enabled: false,
      threshold: 1000
    } : _ref$virtualization,
    _ref$responsive = _ref.responsive,
    responsive = _ref$responsive === void 0 ? {
      sm: 768} : _ref$responsive,
    _ref$mobileCardView = _ref.mobileCardView,
    mobileCardView = _ref$mobileCardView === void 0 ? true : _ref$mobileCardView,
    _ref$stickyHeader = _ref.stickyHeader,
    stickyHeader = _ref$stickyHeader === void 0 ? false : _ref$stickyHeader,
    _ref$stickyColumns = _ref.stickyColumns,
    stickyColumns = _ref$stickyColumns === void 0 ? false : _ref$stickyColumns,
    _ref$resizable = _ref.resizable,
    resizable = _ref$resizable === void 0 ? false : _ref$resizable,
    _ref$reorderable = _ref.reorderable,
    reorderable = _ref$reorderable === void 0 ? false : _ref$reorderable,
    emptyState = _ref.emptyState,
    _ref$permissions = _ref.permissions,
    permissions = _ref$permissions === void 0 ? {
      read: true,
      "export": true
    } : _ref$permissions,
    onSort = _ref.onSort,
    onFilter = _ref.onFilter,
    onPaginationChange = _ref.onPaginationChange,
    onRowClick = _ref.onRowClick,
    onRowDoubleClick = _ref.onRowDoubleClick,
    onRowContextMenu = _ref.onRowContextMenu,
    onColumnResize = _ref.onColumnResize,
    onColumnReorder = _ref.onColumnReorder,
    onExport = _ref.onExport,
    ariaLabel = _ref["aria-label"],
    ariaDescribedBy = _ref["aria-describedby"],
    _ref$dataTestid = _ref["data-testid"],
    testId = _ref$dataTestid === void 0 ? "react-pro-table" : _ref$dataTestid,
    legacyProps = _objectWithoutProperties(_ref, _excluded);
  // Merge with default configurations
  var mergedLocale = _objectSpread2(_objectSpread2({}, defaultLocale), locale);
  var mergedTheme = _objectSpread2(_objectSpread2({}, defaultTheme), theme);
  var themeStyles = {
    "--primary-color": mergedTheme.primaryColor,
    "--primary-hover-color": mergedTheme.primaryColor,
    "--border-color": mergedTheme.borderColor,
    "--header-bg-color": mergedTheme.headerBg,
    "--row-hover-bg-color": mergedTheme.rowHoverBg,
    "--selected-row-bg-color": mergedTheme.selectedRowBg
  };
  var _useLocalStorage = useLocalStorage("table-column-widths-".concat(testId), {}),
    _useLocalStorage2 = _slicedToArray(_useLocalStorage, 2),
    columnWidths = _useLocalStorage2[0],
    setColumnWidths = _useLocalStorage2[1];
  var _useLocalStorage3 = useLocalStorage("table-column-order-".concat(testId), columns.map(function (col) {
      return col.key;
    })),
    _useLocalStorage4 = _slicedToArray(_useLocalStorage3, 2),
    columnOrder = _useLocalStorage4[0],
    setColumnOrder = _useLocalStorage4[1];
  var _useState = react.useState(null),
    _useState2 = _slicedToArray(_useState, 2),
    copiedCell = _useState2[0],
    setCopiedCell = _useState2[1];
  var _useState3 = react.useState({}),
    _useState4 = _slicedToArray(_useState3, 2),
    filterVisible = _useState4[0],
    setFilterVisible = _useState4[1];
  var _useState5 = react.useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    isMobile = _useState6[0],
    setIsMobile = _useState6[1];
  var draggedColumnKey = react.useRef(null);
  var _useTableSort = useTableSort(data, initialSortConfig),
    sortedData = _useTableSort.sortedData,
    sortConfig = _useTableSort.sortConfig,
    handleSort = _useTableSort.handleSort;
  var _useTableFilter = useTableFilter(sortedData, initialFilterConfig),
    filteredData = _useTableFilter.filteredData,
    filterConfig = _useTableFilter.filterConfig,
    globalSearchTerm = _useTableFilter.globalSearchTerm,
    handleFilter = _useTableFilter.handleFilter,
    clearFilter = _useTableFilter.clearFilter,
    clearAllFilters = _useTableFilter.clearAllFilters,
    setGlobalSearchTerm = _useTableFilter.setGlobalSearchTerm;
  var _useTablePagination = useTablePagination(filteredData, pagination === false ? filteredData.length : (pagination === null || pagination === void 0 ? void 0 : pagination.pageSize) || 10),
    paginatedData = _useTablePagination.paginatedData,
    current = _useTablePagination.current,
    pageSize = _useTablePagination.pageSize,
    totalPages = _useTablePagination.totalPages,
    total = _useTablePagination.total,
    handlePageChange = _useTablePagination.handlePageChange,
    handlePageSizeChange = _useTablePagination.handlePageSizeChange,
    resetPagination = _useTablePagination.resetPagination;
  var selection = useTableSelection(paginatedData, rowKey, (rowSelection === null || rowSelection === void 0 ? void 0 : rowSelection.type) || "checkbox");
  //Legacy props support for backward compatibility
  react.useEffect(function () {
    if (legacyProps.columnDisplayNames) {
      console.warn("columnDisplayNames is deprecated. Use column titles instead.");
    }
  }, [legacyProps]);
  react.useEffect(function () {
    var checkMobile = function checkMobile() {
      setIsMobile(window.innerWidth < (responsive.sm || 768));
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return function () {
      return window.removeEventListener("resize", checkMobile);
    };
  }, [responsive.sm]);
  // Sync selection with rowSelection onChange callback
  react.useEffect(function () {
    if ((rowSelection === null || rowSelection === void 0 ? void 0 : rowSelection.onChange) && selection) {
      rowSelection.onChange(selection.selectedKeys, selection.selectedRows);
    }
  }, [selection === null || selection === void 0 ? void 0 : selection.selectedKeys, selection === null || selection === void 0 ? void 0 : selection.selectedRows, rowSelection]);
  react.useEffect(function () {
    onPaginationChange === null || onPaginationChange === void 0 ? void 0 : onPaginationChange({
      current: current,
      pageSize: pageSize
    });
  }, [current, pageSize, onPaginationChange]);
  //Column management
  var processedColumns = react.useMemo(function () {
    var processed = columns.map(function (col) {
      return _objectSpread2(_objectSpread2({}, col), {}, {
        width: columnWidths[col.key] || col.width
      });
    });
    //Apply column order if reorderable
    if (reorderable) {
      processed = columnOrder.map(function (key) {
        return processed.find(function (col) {
          return col.key === key;
        });
      }).filter(Boolean);
    }
    return processed.filter(function (col) {
      return !col.hidden;
    });
  }, [columns, columnWidths, columnOrder, reorderable]);
  var handleSortClick = react.useCallback(function (columnKey) {
    handleSort(columnKey, multiSort);
    onSort === null || onSort === void 0 ? void 0 : onSort(sortConfig);
  }, [handleSort, multiSort, sortConfig, onSort]);
  var handleFilterChange = react.useCallback(function (columnKey, value, type) {
    handleFilter(columnKey, value, type);
    resetPagination();
    onFilter === null || onFilter === void 0 ? void 0 : onFilter(filterConfig);
  }, [handleFilter, resetPagination, filterConfig, onFilter]);
  var handleCellCopy = react.useCallback(/*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(value, cellKey) {
      var _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            if (value) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            _context.p = 1;
            _context.n = 2;
            return navigator.clipboard.writeText(String(value));
          case 2:
            setCopiedCell(cellKey);
            setTimeout(function () {
              return setCopiedCell(null);
            }, 2000);
            _context.n = 4;
            break;
          case 3:
            _context.p = 3;
            _t = _context.v;
            console.warn("Failed to copy to clipboard:", _t);
          case 4:
            return _context.a(2);
        }
      }, _callee, null, [[1, 3]]);
    }));
    return function (_x, _x2) {
      return _ref2.apply(this, arguments);
    };
  }(), []);
  var handleExportData = react.useCallback(function () {
    if (!onExport) {
      // Default CSV export
      var exportColumns = (exportConfig === null || exportConfig === void 0 ? void 0 : exportConfig.columns) || processedColumns.map(function (col) {
        return col.key;
      });
      var exportHeaders = exportColumns.map(function (key) {
        var column = processedColumns.find(function (col) {
          return col.key === key;
        });
        return (column === null || column === void 0 ? void 0 : column.title) || key;
      });
      var csvContent = exportUtils.toCSV((exportConfig === null || exportConfig === void 0 ? void 0 : exportConfig.transformer) ? exportConfig.transformer(filteredData) : filteredData, exportColumns, exportHeaders);
      exportUtils.downloadCSV(csvContent, (exportConfig === null || exportConfig === void 0 ? void 0 : exportConfig.filename) || "table-data.csv");
    } else {
      onExport === null || onExport === void 0 ? void 0 : onExport(filteredData, exportConfig || {});
    }
  }, [onExport, exportConfig, processedColumns, filteredData]);
  var handleColumnResize = react.useCallback(function (event, column) {
    var _a, _b, _c;
    if (!resizable && !column.resizable) return;
    event.preventDefault();
    event.stopPropagation();
    var startX = event.clientX;
    var startWidth = (_c = (_a = columnWidths[column.key]) !== null && _a !== void 0 ? _a : (_b = event.currentTarget.parentElement) === null || _b === void 0 ? void 0 : _b.getBoundingClientRect().width) !== null && _c !== void 0 ? _c : 0;
    var width = startWidth;
    var handleMouseMove = function handleMouseMove(moveEvent) {
      var _a, _b;
      width = Math.max((_a = column.minWidth) !== null && _a !== void 0 ? _a : 40, Math.min((_b = column.maxWidth) !== null && _b !== void 0 ? _b : Number.POSITIVE_INFINITY, startWidth + moveEvent.clientX - startX));
      setColumnWidths(function (previous) {
        return _objectSpread2(_objectSpread2({}, previous), {}, _defineProperty({}, column.key, width));
      });
    };
    var _handleMouseUp = function handleMouseUp() {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", _handleMouseUp);
      onColumnResize === null || onColumnResize === void 0 ? void 0 : onColumnResize(column.key, width);
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", _handleMouseUp);
  }, [columnWidths, onColumnResize, resizable, setColumnWidths]);
  // Render helpers
  var renderSortIcon = function renderSortIcon(column) {
    if (!column.sortable) return null;
    var sortState = sortConfig.find(function (config) {
      return config.key === column.key;
    });
    if (!sortState) {
      return jsxRuntime.jsx(md.MdUnfoldMore, {
        className: modules_2e8406c7.sortIcon
      });
    }
    return sortState.direction === "asc" ? jsxRuntime.jsx(md.MdArrowUpward, {
      className: "".concat(modules_2e8406c7.sortIcon, " ").concat(modules_2e8406c7.sortIconActive)
    }) : jsxRuntime.jsx(md.MdArrowDownward, {
      className: "".concat(modules_2e8406c7.sortIcon, " ").concat(modules_2e8406c7.sortIconActive)
    });
  };
  var renderCellContent = function renderCellContent(value, record, column, index) {
    // Custom render function
    if (column.render) {
      return column.render(value, record, index);
    }
    // Copyable cell
    if (column.copyable) {
      var cellKey = "".concat(getRowKey(record, index), "-").concat(column.key);
      var isCopied = copiedCell === cellKey;
      return jsxRuntime.jsxs("div", {
        className: modules_2e8406c7.copyableCell,
        children: [jsxRuntime.jsx("span", {
          onClick: function onClick() {
            return handleCellCopy(value, cellKey);
          },
          className: modules_2e8406c7.copyableContent,
          "data-tooltip-id": "copy-tooltip-".concat(cellKey),
          "data-tooltip-content": isCopied ? mergedLocale.copied : mergedLocale.copyTooltip,
          children: String(value || "")
        }), jsxRuntime.jsx(md.MdContentCopy, {
          className: modules_2e8406c7.copyIcon,
          onClick: function onClick() {
            return handleCellCopy(value, cellKey);
          }
        }), jsxRuntime.jsx(reactTooltip.Tooltip, {
          id: "copy-tooltip-".concat(cellKey)
        })]
      });
    }
    return jsxRuntime.jsx("span", {
      children: String(value || "")
    });
  };
  var renderHeaderCell = function renderHeaderCell(column) {
    var _a;
    return jsxRuntime.jsxs("th", {
      className: "".concat(modules_2e8406c7.tableHeader, " ").concat(stickyColumns && column.fixed ? modules_2e8406c7.stickyColumn : ""),
      draggable: reorderable,
      onDragStart: function onDragStart() {
        draggedColumnKey.current = column.key;
      },
      onDragOver: function onDragOver(event) {
        if (reorderable) event.preventDefault();
      },
      onDrop: function onDrop(event) {
        event.preventDefault();
        var sourceKey = draggedColumnKey.current;
        draggedColumnKey.current = null;
        if (!reorderable || !sourceKey || sourceKey === column.key) return;
        var nextOrder = columnOrder.filter(function (key) {
          return processedColumns.some(function (item) {
            return item.key === key;
          });
        });
        var sourceIndex = nextOrder.indexOf(sourceKey);
        var targetIndex = nextOrder.indexOf(column.key);
        if (sourceIndex < 0 || targetIndex < 0) return;
        nextOrder.splice(sourceIndex, 1);
        nextOrder.splice(targetIndex, 0, sourceKey);
        setColumnOrder(nextOrder);
        onColumnReorder === null || onColumnReorder === void 0 ? void 0 : onColumnReorder(nextOrder.map(function (key) {
          return processedColumns.find(function (item) {
            return item.key === key;
          });
        }).filter(function (item) {
          return item !== undefined;
        }));
      },
      style: _objectSpread2({
        width: column.width,
        minWidth: column.minWidth,
        maxWidth: column.maxWidth,
        textAlign: column.align || "left"
      }, column.headerStyle),
      onClick: function onClick() {
        return column.sortable && handleSortClick(column.key);
      },
      children: [jsxRuntime.jsxs("div", {
        className: modules_2e8406c7.headerContent,
        children: [jsxRuntime.jsx("span", {
          className: modules_2e8406c7.headerTitle,
          children: column.title
        }), renderSortIcon(column), column.filterable && jsxRuntime.jsx("button", {
          type: "button",
          className: modules_2e8406c7.filterButton,
          "aria-label": "Filter ".concat(column.title),
          "aria-expanded": Boolean(filterVisible[column.key]),
          onClick: function onClick(e) {
            e.stopPropagation();
            setFilterVisible(function (prev) {
              return _objectSpread2(_objectSpread2({}, prev), {}, _defineProperty({}, column.key, !prev[column.key]));
            });
          },
          children: jsxRuntime.jsx(md.MdFilterList, {
            className: "".concat(modules_2e8406c7.filterIcon, " ").concat(filterConfig.some(function (f) {
              return f.key === column.key;
            }) ? modules_2e8406c7.filterIconActive : "")
          })
        })]
      }), filterVisible[column.key] && jsxRuntime.jsx(ColumnFilter, {
        column: column,
        value: (_a = filterConfig.find(function (f) {
          return f.key === column.key;
        })) === null || _a === void 0 ? void 0 : _a.value,
        onChange: function onChange(value) {
          return handleFilterChange(column.key, value, column.filterType || "text");
        },
        onClear: function onClear() {
          return clearFilter(column.key);
        },
        locale: mergedLocale
      }), (resizable || column.resizable) && jsxRuntime.jsx("button", {
        type: "button",
        className: modules_2e8406c7.columnResizeHandle,
        "aria-label": "Resize ".concat(column.title, " column"),
        onMouseDown: function onMouseDown(event) {
          return handleColumnResize(event, column);
        },
        onClick: function onClick(event) {
          return event.stopPropagation();
        }
      })]
    }, column.key);
  };
  var renderBodyCell = function renderBodyCell(record, column, index) {
    var value = column.dataIndex ? typeof column.dataIndex === "function" ? column.dataIndex(record, index) : getNestedValue(record, column.dataIndex) : record[column.key];
    return jsxRuntime.jsx("td", {
      className: "".concat(modules_2e8406c7.tableCell, " ").concat(stickyColumns && column.fixed ? modules_2e8406c7.stickyColumn : ""),
      style: _objectSpread2({
        textAlign: column.align || "left"
      }, column.cellStyle),
      children: renderCellContent(value, record, column, index)
    }, column.key);
  };
  var getRowKey = function getRowKey(record, index) {
    return typeof rowKey === "function" ? rowKey(record, index) : record[rowKey] || index;
  };
  var renderSelectionColumn = function renderSelectionColumn() {
    if (!rowSelection) return null;
    return jsxRuntime.jsx("th", {
      className: modules_2e8406c7.tableHeader,
      children: rowSelection.type === "checkbox" && jsxRuntime.jsx("div", {
        className: modules_2e8406c7.checkboxContainer,
        role: "checkbox",
        "aria-checked": selection.isAllSelected ? "true" : selection.isIndeterminate ? "mixed" : "false",
        tabIndex: 0,
        onClick: function onClick() {
          return selection.handleSelectAll(!selection.isAllSelected);
        },
        onKeyDown: function onKeyDown(e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selection.handleSelectAll(!selection.isAllSelected);
          }
        },
        children: selection.isAllSelected ? jsxRuntime.jsx(md.MdCheckBox, {
          className: modules_2e8406c7.checkbox
        }) : selection.isIndeterminate ? jsxRuntime.jsx(md.MdIndeterminateCheckBox, {
          className: modules_2e8406c7.checkbox
        }) : jsxRuntime.jsx(md.MdCheckBoxOutlineBlank, {
          className: modules_2e8406c7.checkbox
        })
      })
    });
  };
  var renderSelectionCell = function renderSelectionCell(record, index) {
    var _a;
    if (!rowSelection) return null;
    var isSelected = selection.isSelected(record, index);
    var checkboxProps = ((_a = rowSelection.getCheckboxProps) === null || _a === void 0 ? void 0 : _a.call(rowSelection, record)) || {};
    return jsxRuntime.jsx("td", {
      className: modules_2e8406c7.tableCell,
      children: jsxRuntime.jsx("div", {
        className: modules_2e8406c7.checkboxContainer,
        role: "checkbox",
        "aria-checked": isSelected ? "true" : "false",
        "aria-disabled": checkboxProps.disabled || false,
        tabIndex: checkboxProps.disabled ? -1 : 0,
        onClick: function onClick() {
          return !checkboxProps.disabled && selection.handleSelect(record, index, !isSelected);
        },
        onKeyDown: function onKeyDown(e) {
          if (!checkboxProps.disabled && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            selection.handleSelect(record, index, !isSelected);
          }
        },
        children: isSelected ? jsxRuntime.jsx(md.MdCheckBox, {
          className: "".concat(modules_2e8406c7.checkbox, " ").concat(checkboxProps.disabled ? modules_2e8406c7.disabled : "")
        }) : jsxRuntime.jsx(md.MdCheckBoxOutlineBlank, {
          className: "".concat(modules_2e8406c7.checkbox, " ").concat(checkboxProps.disabled ? modules_2e8406c7.disabled : "")
        })
      })
    });
  };
  // Don't render if no read permission
  if (!permissions.read) {
    return jsxRuntime.jsx("div", {
      className: modules_2e8406c7.noPermission,
      "data-testid": "".concat(testId, "-no-permission"),
      children: mergedLocale.noPermission
    });
  }
  // Loading state
  if (loading) {
    return jsxRuntime.jsx("div", {
      className: modules_2e8406c7.loadingContainer,
      "data-testid": "".concat(testId, "-loading"),
      children: loadingComponent || jsxRuntime.jsxs("div", {
        className: modules_2e8406c7.loadingSpinner,
        children: [jsxRuntime.jsx(md.MdRefresh, {
          className: modules_2e8406c7.spinner
        }), jsxRuntime.jsx("span", {
          children: mergedLocale.loading
        })]
      })
    });
  }
  // Mobile card view
  if (isMobile && mobileCardView) {
    return jsxRuntime.jsx(MobileCard, {
      data: paginatedData,
      columns: processedColumns,
      actions: actions,
      selection: rowSelection ? selection : undefined,
      locale: mergedLocale,
      theme: mergedTheme,
      onRowClick: onRowClick,
      testId: testId
    });
  }
  // Virtualized table for large datasets
  if (virtualization.enabled && filteredData.length >= (virtualization.threshold || 1000)) {
    return jsxRuntime.jsx(VirtualizedTable, {
      data: filteredData,
      columns: processedColumns,
      rowHeight: virtualization.estimatedRowHeight || 50,
      height: 600,
      locale: mergedLocale,
      theme: mergedTheme,
      testId: testId
    });
  }
  var displayData = pagination === false ? filteredData : paginatedData;
  return jsxRuntime.jsxs("div", {
    className: modules_2e8406c7.tableContainer,
    style: _objectSpread2(_objectSpread2({}, containerStyle), {}, {
      borderColor: mergedTheme.borderColor,
      borderRadius: mergedTheme.borderRadius,
      boxShadow: mergedTheme.boxShadow,
      fontFamily: mergedTheme.fontFamily
    }, themeStyles),
    "data-testid": testId,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    children: [jsxRuntime.jsxs("div", {
      className: modules_2e8406c7.containerHeader,
      children: [title && jsxRuntime.jsx("h2", {
        className: modules_2e8406c7.tableTitle,
        children: title
      }), jsxRuntime.jsxs("div", {
        className: modules_2e8406c7.tableControls,
        children: [globalSearch && jsxRuntime.jsxs("div", {
          className: modules_2e8406c7.globalSearch,
          children: [jsxRuntime.jsx("input", {
            type: "text",
            placeholder: searchPlaceholder || mergedLocale.filterPlaceholder,
            value: globalSearchTerm,
            onChange: function onChange(e) {
              return setGlobalSearchTerm(e.target.value);
            },
            className: modules_2e8406c7.searchInput,
            "data-testid": "".concat(testId, "-global-search")
          }), globalSearchTerm && jsxRuntime.jsx(md.MdClear, {
            className: modules_2e8406c7.clearSearchButton,
            onClick: function onClick() {
              return setGlobalSearchTerm("");
            }
          })]
        }), (filterConfig.length > 0 || globalSearchTerm) && jsxRuntime.jsxs("button", {
          className: modules_2e8406c7.clearFiltersButton,
          onClick: clearAllFilters,
          "data-testid": "".concat(testId, "-clear-filters"),
          children: [jsxRuntime.jsx(md.MdClear, {}), " Clear Filters"]
        }), permissions["export"] && (exportConfig || onExport) && jsxRuntime.jsxs("button", {
          className: modules_2e8406c7.exportButton,
          onClick: handleExportData,
          "data-testid": "".concat(testId, "-export"),
          children: [jsxRuntime.jsx(md.MdFileDownload, {}), " ", mergedLocale.exportCSV]
        })]
      })]
    }), displayData.length > 0 ? jsxRuntime.jsx("div", {
      className: modules_2e8406c7.tableWrapper,
      children: jsxRuntime.jsxs("table", {
        className: "".concat(modules_2e8406c7.table, " ").concat(stickyHeader ? modules_2e8406c7.stickyHeader : ""),
        style: tableStyle,
        children: [jsxRuntime.jsx("thead", {
          children: jsxRuntime.jsxs("tr", {
            children: [renderSelectionColumn(), processedColumns.map(renderHeaderCell), actions.length > 0 && jsxRuntime.jsx("th", {
              className: modules_2e8406c7.tableHeader,
              children: "Actions"
            })]
          })
        }), jsxRuntime.jsx("tbody", {
          children: displayData.map(function (record, index) {
            return jsxRuntime.jsxs("tr", {
              className: "".concat(modules_2e8406c7.tableRow, " ").concat(typeof rowClassName === "function" ? rowClassName(record, index) : rowClassName || "", " ").concat((selection === null || selection === void 0 ? void 0 : selection.isSelected(record, index)) ? modules_2e8406c7.selectedRow : ""),
              style: typeof rowStyle === "function" ? rowStyle(record, index) : rowStyle,
              onClick: function onClick(e) {
                return onRowClick === null || onRowClick === void 0 ? void 0 : onRowClick(record, index, e);
              },
              onDoubleClick: function onDoubleClick(e) {
                return onRowDoubleClick === null || onRowDoubleClick === void 0 ? void 0 : onRowDoubleClick(record, index, e);
              },
              onContextMenu: function onContextMenu(e) {
                return onRowContextMenu === null || onRowContextMenu === void 0 ? void 0 : onRowContextMenu(record, index, e);
              },
              children: [renderSelectionCell(record, index), processedColumns.map(function (column) {
                return renderBodyCell(record, column, index);
              }), actions.length > 0 && jsxRuntime.jsx("td", {
                className: modules_2e8406c7.tableCell,
                children: jsxRuntime.jsx("div", {
                  className: modules_2e8406c7.actionsContainer,
                  children: actions.map(function (action) {
                    return jsxRuntime.jsxs("button", {
                      className: "".concat(modules_2e8406c7.actionButton, " ").concat(modules_2e8406c7["actionButton".concat(action.type || "default")]),
                      onClick: function onClick() {
                        return action.onClick(record, index);
                      },
                      disabled: typeof action.disabled === "function" ? action.disabled(record, index) : action.disabled,
                      title: action.tooltip,
                      "data-testid": "".concat(testId, "-action-").concat(action.key),
                      children: [action.icon, action.label]
                    }, action.key);
                  })
                })
              })]
            }, getRowKey(record, index));
          })
        })]
      })
    }) : jsxRuntime.jsx("div", {
      className: modules_2e8406c7.emptyState,
      "data-testid": "".concat(testId, "-empty"),
      children: emptyState || jsxRuntime.jsxs("div", {
        className: modules_2e8406c7.emptyStateContent,
        children: [jsxRuntime.jsx(md.MdFilterList, {
          className: modules_2e8406c7.emptyStateIcon
        }), jsxRuntime.jsx("p", {
          children: mergedLocale.noData
        })]
      })
    }), pagination !== false && total > (pagination.pageSize || 10) && jsxRuntime.jsx(Pagination, {
      current: current,
      total: total,
      pageSize: pageSize,
      totalPages: totalPages,
      onChange: handlePageChange,
      onPageSizeChange: handlePageSizeChange,
      showSizeChanger: pagination.showSizeChanger,
      showQuickJumper: pagination.showQuickJumper,
      showTotal: pagination.showTotal,
      locale: mergedLocale,
      testId: "".concat(testId, "-pagination")
    })]
  });
}

exports.ColumnFilter = ColumnFilter;
exports.MobileCard = MobileCard;
exports.Pagination = Pagination;
exports.Table = Table;
exports.VirtualizedTable = VirtualizedTable;
exports.default = Table;
exports.defaultLocale = defaultLocale;
exports.defaultTheme = defaultTheme;
exports.exportUtils = exportUtils;
exports.getNestedValue = getNestedValue;
exports.useDebounce = useDebounce;
exports.useLocalStorage = useLocalStorage;
exports.useTableFilter = useTableFilter;
exports.useTablePagination = useTablePagination;
exports.useTableSelection = useTableSelection;
exports.useTableSort = useTableSort;
//# sourceMappingURL=index.js.map
