import { useState } from 'react';
import { Combobox } from '@headlessui/react';
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid';

import type { Employee } from '../types';

interface Props {
  employees: Employee[];
  selected: Employee | null;
  onChange: (value: Employee | null) => void;
}

function classNames(...classes: (string | boolean)[]) {
  return classes.filter(Boolean).join(' ');
}

export default function SingleSelectEmployee({ employees, selected, onChange }: Props) {
  const [query, setQuery] = useState('');

  const filteredEmployees =
    query === ''
      ? employees
      : employees.filter((employee) => {
        return employee.name.toLowerCase().includes(query.toLowerCase());
      });

  // Ensure the list is unique before rendering
  const uniqueFilteredEmployees = Array.from(new Map(filteredEmployees.map(item => [item.id, item])).values());

  return (
    <Combobox as="div" value={selected} onChange={onChange} by="id">
      <div className="relative">
        <Combobox.Input
          className="w-full rounded-xl  border-0 bg-white py-4 pl-4 pr-10 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-0 focus:ring-inset focus:ring-indigo-600 sm:text-md sm:leading-6"
          onChange={(event) => setQuery(event.target.value)}
          displayValue={(employee: Employee) => employee?.name || ''}
          placeholder="Search for an employee..."
        />
        <Combobox.Button className="absolute inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none">
          <ChevronUpDownIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
        </Combobox.Button>

        {filteredEmployees.length > 0 && (
          <Combobox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
            {uniqueFilteredEmployees.map((employee) => (
              <Combobox.Option
                key={employee.id}
                value={employee}
                className={({ active }) =>
                  classNames(
                    'relative cursor-default select-none py-2 pl-3 pr-9',
                    active ? 'bg-indigo-600 text-white' : 'text-gray-900'
                  )
                }
              >
                {({ active, selected }) => (
                  <>
                    <span className={classNames('block truncate', selected && 'font-semibold')}>{employee.name}</span>
                    {selected && (
                      <span
                        className={classNames(
                          'absolute inset-y-0 right-0 flex items-center pr-4',
                          active ? 'text-white' : 'text-indigo-600'
                        )}
                      >
                        <CheckIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    )}
                  </>
                )}
              </Combobox.Option>
            ))}
          </Combobox.Options>
        )}
      </div>
    </Combobox>
  );
}
