import { useState } from 'react';
import { Combobox } from '@headlessui/react';
import { CheckIcon, ChevronUpDownIcon, XMarkIcon } from '@heroicons/react/20/solid';
import type { Employee } from '../types';

interface Props {
  employees: Employee[];
  selected: Employee[];
  onChange: (value: Employee[]) => void;
}

function classNames(...classes: (string | boolean)[]) {
  return classes.filter(Boolean).join(' ');
}

export default function MultiSelectEmployee({ employees, selected, onChange }: Props) {
  const [query, setQuery] = useState('');

  const handleDeselect = (employeeToDeselect: Employee) => {
    onChange(selected.filter(emp => emp.id !== employeeToDeselect.id));
  };

  // Filter out already selected employees from the options list
  const unselectedEmployees = employees.filter(
    (employee) => !selected.some((selectedEmployee) => selectedEmployee.id === employee.id)
  );

  const filteredEmployees =
    query === ''
      ? unselectedEmployees
      : unselectedEmployees.filter((employee) => {
        return employee.name.toLowerCase().includes(query.toLowerCase());
      });

  // Ensure the list is unique before rendering
  const uniqueFilteredEmployees = Array.from(new Map(filteredEmployees.map(item => [item.id, item])).values());

  return (
    <Combobox as="div" value={selected} onChange={onChange} by="id" multiple>
      <div className="relative">
        {/* PERUBAHAN UTAMA: Border dan Shadow lebih halus & modern */}
        <div className="w-full rounded-xl border border-gray-200 bg-white shadow-sm ring-1 ring-gray-300 ring-opacity-5 focus-within:ring-2 focus-within:ring-blue-500">
          <div className="flex flex-wrap items-center gap-1.5 p-2">
            {selected.map((employee) => (
              /* Chip/Badge yang lebih elegan */
              <span key={employee.id} className="inline-flex items-center gap-x-1 rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 transition duration-150">
                {employee.name}
                <button
                  type="button"
                  onClick={() => handleDeselect(employee)}
                  className="group relative -mr-1 h-4 w-4 rounded-full text-blue-400 hover:text-blue-700 hover:bg-blue-100/50 transition duration-150"
                >
                  <span className="sr-only">Hapus {employee.name}</span>
                  {/* Menggunakan XMarkIcon dengan ukuran yang pas */}
                  <XMarkIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </span>
            ))}
            <Combobox.Input
              /* Input field disederhanakan dan padding disesuaikan */
              className="grow bg-transparent border-0 py-2 text-gray-800 placeholder:text-gray-400 focus:ring-0 sm:text-base "
              onChange={(event) => setQuery(event.target.value)}
              placeholder={selected.length === 0 ? "Cari atau tambahkan nama karyawan..." : ""}
            />
          </div>
        </div>

        {/* Tombol dropdown diatur agar tidak overlap dengan konten input */}
        <Combobox.Button className="absolute inset-y-0 right-0 flex items-center pr-3 focus:outline-none">
          <ChevronUpDownIcon className="h-5 w-5 text-gray-400 hover:text-gray-600 transition duration-150" aria-hidden="true" />
        </Combobox.Button>

        {filteredEmployees.length > 0 && (
          /* Options List yang lebih menonjol */
          <Combobox.Options className="absolute z-20 mt-2 max-h-72 w-full overflow-auto rounded-xl bg-white py-1 text-base shadow-xl ring-1 ring-black ring-opacity-10 focus:outline-none sm:text-sm">
            {uniqueFilteredEmployees.map((employee) => (
              <Combobox.Option
                key={employee.id}
                value={employee}
                className={({ active }) =>
                  classNames(
                    'relative cursor-default select-none py-2 pl-4 pr-9 mx-1 rounded-lg', // Ditambahkan margin/rounded di sini
                    active ? 'bg-blue-600 text-white' : 'text-gray-900',
                  )
                }
              >
                {({ active, selected }) => (
                  <>
                    {/* Nama Karyawan */}
                    <span className={classNames('block truncate', selected ? 'font-bold' : 'font-medium')}>{employee.name}</span>

                    {/* Checkmark saat dipilih */}
                    {selected && (
                      <span
                        className={classNames(
                          'absolute inset-y-0 right-0 flex items-center pr-4',
                          active ? 'text-white' : 'text-blue-600' // Warna blue-600 untuk selected non-active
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
