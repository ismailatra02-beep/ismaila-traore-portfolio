library ieee;
use ieee.std_logic_1164.all;

entity HC595_Transmitter is
    generic (TICKS_PER_PHASE : positive := 2);
    port (
        clk, reset, start : in std_logic;
        frame : in std_logic_vector(15 downto 0);
        ds, shcp, stcp, busy, done : out std_logic
    );
end HC595_Transmitter;

architecture behavior of HC595_Transmitter is
    type state_type is (IDLE, SETUP_BIT, CLOCK_HIGH, CLOCK_LOW, LATCH_HIGH, LATCH_LOW);
    signal state : state_type;
    signal data : std_logic_vector(15 downto 0);
    signal bit_index : integer range 0 to 15;
    signal ticks : integer range 0 to TICKS_PER_PHASE-1;
begin
    ds <= data(bit_index);
    shcp <= '1' when state = CLOCK_HIGH else '0';
    stcp <= '1' when state = LATCH_HIGH else '0';
    busy <= '0' when state = IDLE else '1';

    process(clk, reset)
    begin
        if reset = '0' then
            state <= IDLE;
            data <= (others => '0');
            bit_index <= 15;
            ticks <= 0;
            done <= '0';
        elsif rising_edge(clk) then
            done <= '0';
            if state = IDLE then
                ticks <= 0;
                if start = '1' then
                    data <= frame;
                    bit_index <= 15;
                    state <= SETUP_BIT;
                end if;
            elsif ticks = TICKS_PER_PHASE-1 then
                ticks <= 0;
                case state is
                    when SETUP_BIT  => state <= CLOCK_HIGH;
                    when CLOCK_HIGH => state <= CLOCK_LOW;
                    when CLOCK_LOW =>
                        if bit_index = 0 then
                            state <= LATCH_HIGH;
                        else
                            bit_index <= bit_index - 1;
                            state <= SETUP_BIT;
                        end if;
                    when LATCH_HIGH => state <= LATCH_LOW;
                    when LATCH_LOW =>
                        state <= IDLE;
                        done <= '1';
                    when IDLE => null;
                end case;
            else
                ticks <= ticks + 1;
            end if;
        end if;
    end process;
end behavior;
