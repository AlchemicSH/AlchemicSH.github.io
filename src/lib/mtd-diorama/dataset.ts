// 논문(Sensors 2024, 24(13), 4369)의 Table 3, Table 4 에 실린 데이터셋
export const MTD_CSV = `Name,Section Code,What,When,How
MTD_01,N,IP Address,Prevention,Shuffling
MTD_01,S,File Path,Prevention,Shuffling
MTD_02,N,MAC Address,Detection,Decoy
MTD_02,A,Process PID,Detection,Decoy
MTD_03,N,Protocol,Detection,Randomization
MTD_03,N,IP Address,Detection,Randomization
MTD_04,S,File Name,Prevention,Randomization
MTD_04,S,File Path,Prevention,Randomization
MTD_04,O,Registry Path,Prevention,Randomization
MTD_05,A,Process BaseAddress,Prevention,Variation
MTD_06,N,IP Hash Key,Detection,Decoy
MTD_06,N,MAC Address,Detection,Decoy
MTD_06,N,Protocol,Detection,Decoy
MTD_06,L,EventLog EID,Detection,Decoy
MTD_07,S,File Type,Prevention,Variation
MTD_07,S,File Timestamp,Prevention,Variation
MTD_07,L,EventLog Index,Prevention,Variation
MTD_08,S,File SectionName,Detection,Shuffling
MTD_08,O,Registry Path,Detection,Shuffling
MTD_08,O,Registry Text,Detection,Shuffling
MTD_09,A,Process PID,Prevention,Shuffling
MTD_09,A,Process Timestamp,Prevention,Shuffling
MTD_10,N,Topology,Detection,HW Switch
MTD_11,N,DNS Host,Prevention,Decoy
MTD_12,S,File sha256sum,Prevention,Randomization
MTD_12,S,Volume DevicePath,Prevention,Randomization
MTD_12,L,EventLog User,Prevention,Randomization
MTD_13,N,Topology,Prevention,Patternization
MTD_14,L,EventLog Type,Detection,Shuffling
`;

export const ATTACK_CSV = `Name,Section Code,Attack Surface
Attack_01,N,IP Address
Attack_01,N,MAC Address
Attack_01,S,File Path
Attack_01,A,Process PID
Attack_02,N,Protocol
Attack_02,N,IP Address
Attack_02,S,File Name
Attack_02,S,File Path
Attack_02,O,Registry Path
Attack_02,A,Process BaseAddress
Attack_03,N,IP Hash Key
Attack_03,N,MAC Address
Attack_03,N,Protocol
Attack_03,S,File Type
Attack_03,S,File Timestamp
Attack_03,S,File SectionName
Attack_03,O,Registry Path
Attack_03,O,Registry Text
Attack_03,A,Process PID
Attack_03,A,Process Timestamp
Attack_03,L,EventLog EID
Attack_03,L,EventLog Index
Attack_04,N,Topology
Attack_04,N,DNS Host
Attack_04,S,File sha256sum
Attack_04,S,Volume DevicePath
Attack_04,O,Registry KeyPath
Attack_04,O,Registry Value
Attack_04,A,Process Username
Attack_04,A,Process SecurityID
Attack_04,L,EventLog User
Attack_04,L,EventLog Type
`;
