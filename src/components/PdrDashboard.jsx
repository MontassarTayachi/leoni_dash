import React, { useEffect, useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

import { parseDetailsSheet, calculateSummary, extractMonthlyData } from '../utils/excelParser';
import Header from './Header';
import FilterBar from './FilterBar';
import KpisRow from './KpisRow';
import MonthlyTrendChart from './MonthlyTrendChart';
import BreakdownSection from './BreakdownSection';
import TopDesignationsSection from './TopDesignationsSection';
import MovementsTable from './MovementsTable';
import Footer from './Footer';
import { LoadingScreen, ErrorScreen, EmptyScreen } from './StatusScreens';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const EMPTY_SUMMARY = {
  top_fourn: [], top_famille: [], top_desig: [], top_machine: [], top_tech: [], top_expensive: [],
  grand_total: 0, total_qte: 0, nb_transactions: 0, date_min: '', date_max: '',
  nb_fourn: 0, nb_machines: 0, nb_tech: 0,
};

const PAGE_SIZE = 40;
const EXCEL_FILE_PATH = '/data/Suivi__journalier_PDR_par_moi_-_.xlsx';

export default function PdrDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [months, setMonths] = useState([]);
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [details, setDetails] = useState([]);

  const [filteredRows, setFilteredRows] = useState([]);
  const [sortKey, setSortKey] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);

  useEffect(() => {
    async function loadExcelData() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(EXCEL_FILE_PATH);
        if (!response.ok) {
          throw new Error('Fichier Excel non trouve. Placez votre fichier dans public/data/.');
        }

        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });

        const parsedDetails = parseDetailsSheet(workbook);
        setDetails(parsedDetails);
        setFilteredRows(parsedDetails);
        setSummary(calculateSummary(parsedDetails));
        setMonths(extractMonthlyData(parsedDetails));
      } catch (err) {
        setError(err.message || 'Erreur de chargement.');
      } finally {
        setLoading(false);
      }
    }

    loadExcelData();
  }, []);

  function handleFilter(event) {
    const val = event.target.value.toLowerCase();
    const newRows = details.filter((d) =>
      d.designation.toLowerCase().includes(val) ||
      d.technicien.toLowerCase().includes(val) ||
      d.machine.toLowerCase().includes(val) ||
      d.fournisseur.toLowerCase().includes(val) ||
      d.famille.toLowerCase().includes(val)
    );
    setFilteredRows(newRows);
    setPage(1);
  }

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir((dir) => (dir === 'asc' ? 'desc' : 'asc'));
      return;
    }
    setSortKey(key);
    setSortDir('desc');
  }

  const sortedRows = useMemo(() => {
    const sorted = [...filteredRows];
    sorted.sort((a, b) => {
      let va = a[sortKey];
      let vb = b[sortKey];
      if (typeof va === 'string') {
        va = va.toLowerCase();
        vb = vb.toLowerCase();
      }
      if (va < vb) {
        return sortDir === 'asc' ? -1 : 1;
      }
      if (va > vb) {
        return sortDir === 'asc' ? 1 : -1;
      }
      return 0;
    });
    return sorted;
  }, [filteredRows, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sortedRows.length / PAGE_SIZE));
  const pageRows = sortedRows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (loading) {
    return <LoadingScreen inline />;
  }

  if (error) {
    return <ErrorScreen message={error} inline />;
  }

  if (details.length === 0) {
    return <EmptyScreen inline />;
  }

  return (
    <>
      <Header dateMin={summary.date_min} dateMax={summary.date_max} nbLignes={details.length} />

      <FilterBar
        resultCount={filteredRows.length}
        onFilter={handleFilter}
        onReset={() => setFilteredRows(details)}
      />

      <KpisRow summary={summary} />
      <MonthlyTrendChart months={months} grandTotal={summary.grand_total} />
      <BreakdownSection summary={summary} />
      <TopDesignationsSection summary={summary} />

      <MovementsTable
        rows={pageRows}
        totalCount={sortedRows.length}
        sortKey={sortKey}
        sortDir={sortDir}
        onSort={handleSort}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      <Footer />
    </>
  );
}
