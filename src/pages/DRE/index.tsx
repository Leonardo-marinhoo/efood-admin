import React, { useState, useMemo } from "react";
import { useGetDREQuery } from "../../services/api/financialApi";
import LayoutContainer from "../../layout/LayoutContainer";
import { Container } from "../../styles/globalStyles";
import * as S from "./styles";
import { format } from "date-fns";
import {
  FaDownload,
  FaCalendarAlt,
  FaChartLine,
  FaEquals,
} from "react-icons/fa";

// Tópicos obrigatórios do DRE conforme legislação brasileira
const TOPICOS_DRE = [
  {
    id: "receita_bruta",
    nome: "Receita bruta",
    categoria: "receitas",
    obrigatorio: true,
    implementado: true,
    isResultado: false,
    tipo: "receita",
  },
  {
    id: "deducoes_abatimentos",
    nome: "Deduções e abatimentos",
    categoria: "deducoes",
    obrigatorio: true,
    implementado: true,
    isResultado: false,
    tipo: "deducao",
  },
  {
    id: "receita_liquida",
    nome: "Receita líquida",
    categoria: "receitas",
    obrigatorio: true,
    implementado: true,
    isResultado: true,
    tipo: "resultado",
  },
  {
    id: "custos_vendas",
    nome: "Custos de vendas",
    categoria: "custos",
    obrigatorio: true,
    implementado: true,
    isResultado: false,
    tipo: "custo",
  },
  {
    id: "lucro_bruto",
    nome: "Lucro bruto",
    categoria: "resultados",
    obrigatorio: true,
    implementado: true,
    isResultado: true,
    tipo: "resultado",
  },
  {
    id: "despesas_administrativas",
    nome: "Despesas operacionais",
    categoria: "despesas",
    obrigatorio: true,
    implementado: true,
    isResultado: false,
    tipo: "despesa",
  },
  {
    id: "despesas_vendas",
    nome: "Despesas com vendas",
    categoria: "despesas",
    obrigatorio: true,
    implementado: false,
    isResultado: false,
    tipo: "despesa",
  },
  {
    id: "despesas_financeiras",
    nome: "Despesas financeiras",
    categoria: "despesas",
    obrigatorio: true,
    implementado: true,
    isResultado: false,
    tipo: "despesa",
  },
  {
    id: "resultado_antes_irpj_csll",
    nome: "Resultado antes do IRPJ e da CSLL",
    categoria: "resultados",
    obrigatorio: true,
    implementado: true,
    isResultado: true,
    tipo: "resultado",
  },
  {
    id: "provisao_irpj_csll",
    nome: "Provisão para IRPJ e CSLL",
    categoria: "tributos",
    obrigatorio: true,
    implementado: false,
    isResultado: false,
    tipo: "tributo",
  },
  {
    id: "resultado_exercicio",
    nome: "Resultado do exercício",
    categoria: "resultados",
    obrigatorio: true,
    implementado: true,
    isResultado: true,
    tipo: "resultado",
  },
];

const MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export default function DRE() {
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);

  // Gerar datas para o ano selecionado
  const yearDates = useMemo(() => {
    const dates = [];
    for (let month = 0; month < 12; month++) {
      const startDate = new Date(selectedYear, month, 1);
      const endDate = new Date(selectedYear, month + 1, 0);
      dates.push({
        month: month + 1,
        monthName: MESES[month],
        startDate: format(startDate, "yyyy-MM-dd"),
        endDate: format(endDate, "yyyy-MM-dd"),
      });
    }
    return dates;
  }, [selectedYear]);

  // Buscar dados DRE para cada mês
  const dreQueries = yearDates.map((date) =>
    useGetDREQuery({
      start_date: date.startDate,
      end_date: date.endDate,
    })
  );

  const formatCurrency = (value: string | number) => {
    const numValue = typeof value === "string" ? parseFloat(value) : value;
    return numValue.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(2)}%`;
  };

  const getValueForTopic = (topicId: string, monthData: any) => {
    if (!monthData || monthData.isLoading || monthData.error) {
      return "";
    }

    const data = monthData.data;
    if (!data || !data.dre) return "";

    switch (topicId) {
      case "receita_bruta":
        return formatCurrency(data.dre["Receita Bruta"]?.gross_amount || 0);
      case "deducoes_abatimentos":
        return formatCurrency(data.dre["Deduções"]?.gross_amount || 0);
      case "receita_liquida":
        const receitaBruta = data.dre["Receita Bruta"]?.gross_amount || 0;
        const deducoes = data.dre["Deduções"]?.gross_amount || 0;
        return formatCurrency(receitaBruta - deducoes);
      case "custos_vendas":
        return formatCurrency(data.dre["CPV"]?.gross_amount || 0);
      case "lucro_bruto":
        const receitaLiquida =
          (data.dre["Receita Bruta"]?.gross_amount || 0) -
          (data.dre["Deduções"]?.gross_amount || 0);
        const custosVendas = data.dre["CPV"]?.gross_amount || 0;
        return formatCurrency(receitaLiquida - custosVendas);
      case "despesas_administrativas":
        return formatCurrency(
          data.dre["Despesa Operacional"]?.gross_amount || 0
        );
      case "despesas_vendas":
        return "-"; // Não implementado ainda
      case "despesas_financeiras":
        return formatCurrency(
          data.dre["Despesa Financeira"]?.gross_amount || 0
        );
      case "resultado_antes_irpj_csll":
        const lucroBruto =
          (data.dre["Receita Bruta"]?.gross_amount || 0) -
          (data.dre["Deduções"]?.gross_amount || 0) -
          (data.dre["CPV"]?.gross_amount || 0);
        const despesasOperacionais =
          data.dre["Despesa Operacional"]?.gross_amount || 0;
        const despesasFinanceiras =
          data.dre["Despesa Financeira"]?.gross_amount || 0;
        return formatCurrency(
          lucroBruto - despesasOperacionais - despesasFinanceiras
        );
      case "provisao_irpj_csll":
        return "-"; // Não implementado ainda
      case "resultado_exercicio":
        const resultadoAntes =
          (data.dre["Receita Bruta"]?.gross_amount || 0) -
          (data.dre["Deduções"]?.gross_amount || 0) -
          (data.dre["CPV"]?.gross_amount || 0) -
          (data.dre["Despesa Operacional"]?.gross_amount || 0) -
          (data.dre["Despesa Financeira"]?.gross_amount || 0);
        return formatCurrency(resultadoAntes);
      default:
        return "";
    }
  };

  const exportToCSV = () => {
    const csvData = [
      ["Tópico", ...MESES],
      ...TOPICOS_DRE.map((topic) => [
        topic.nome,
        ...yearDates.map((_, index) =>
          getValueForTopic(topic.id, dreQueries[index])
        ),
      ]),
    ];

    const csvContent = csvData.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `DRE_${selectedYear}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <LayoutContainer>
      <Container>
        <S.Header>
          <S.Title>
            <FaChartLine />
            Relatório DRE - Demonstração do Resultado do Exercício
          </S.Title>
          <S.Actions>
            <S.YearSelector>
              <FaCalendarAlt />
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              >
                {Array.from({ length: 5 }, (_, i) => currentYear - i).map(
                  (year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  )
                )}
              </select>
            </S.YearSelector>
            <S.ExportButton onClick={exportToCSV}>
              <FaDownload />
              Exportar CSV
            </S.ExportButton>
          </S.Actions>
        </S.Header>

        <S.InfoBox>
          <S.InfoTitle>Informações sobre o DRE</S.InfoTitle>
          <S.InfoText>
            Este relatório apresenta a Demonstração do Resultado do Exercício
            conforme exigido pela legislação brasileira. Os tópicos marcados
            como "Implementar" serão habilitados conforme o desenvolvimento de
            funcionalidades adicionais.
          </S.InfoText>
        </S.InfoBox>

        <S.TableContainer>
          <S.Table>
            <S.TableHeader>
              <S.TableHeaderCell>Tópicos DRE</S.TableHeaderCell>
              {MESES.map((mes, index) => (
                <S.TableHeaderCell key={index}>
                  {mes}
                  <S.MonthSubtitle>{selectedYear}</S.MonthSubtitle>
                </S.TableHeaderCell>
              ))}
            </S.TableHeader>

            <S.TableBody>
              {TOPICOS_DRE.map((topico) => (
                <S.TableRow
                  key={topico.id}
                  $isHighlighted={
                    topico.id === "receita_bruta" || topico.isResultado
                  }
                >
                  <S.TopicCell>
                    {topico.isResultado && (
                      <S.IconWrapper>
                        <FaEquals />
                      </S.IconWrapper>
                    )}
                    {topico.nome}
                  </S.TopicCell>
                  {yearDates.map((_, monthIndex) => (
                    <S.TableCell key={monthIndex}>
                      {getValueForTopic(topico.id, dreQueries[monthIndex])}
                    </S.TableCell>
                  ))}
                </S.TableRow>
              ))}
            </S.TableBody>
          </S.Table>
        </S.TableContainer>

        <S.Legend>
          <S.LegendTitle>Legenda:</S.LegendTitle>
          <S.LegendItem>
            <S.IconWrapper>
              <FaEquals />
            </S.IconWrapper>
            Tópicos de Resultado (=)
          </S.LegendItem>
        </S.Legend>
      </Container>
    </LayoutContainer>
  );
}
